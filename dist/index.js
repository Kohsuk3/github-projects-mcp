#!/usr/bin/env node
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ErrorCode, ListToolsRequestSchema, McpError, } from '@modelcontextprotocol/sdk/types.js';
import { GitHubClient } from './github-client.js';
const server = new Server({
    name: 'github-projects-mcp',
    version: '0.1.0',
}, {
    capabilities: {
        tools: {},
    },
});
// GitHub token from environment
const token = process.env.GITHUB_TOKEN;
if (!token) {
    throw new Error('GITHUB_TOKEN environment variable is required');
}
const githubClient = new GitHubClient({ token });
// Tool definitions
const LIST_PROJECTS_TOOL = {
    name: 'list_projects',
    description: 'List GitHub Projects v2 for a repository',
    inputSchema: {
        type: 'object',
        properties: {
            owner: {
                type: 'string',
                description: 'Repository owner',
            },
            repo: {
                type: 'string',
                description: 'Repository name',
            },
        },
        required: ['owner', 'repo'],
    },
};
const GET_PROJECT_TOOL = {
    name: 'get_project',
    description: 'Get detailed information about a specific project',
    inputSchema: {
        type: 'object',
        properties: {
            projectId: {
                type: 'string',
                description: 'Project ID',
            },
        },
        required: ['projectId'],
    },
};
const LIST_PROJECT_ITEMS_TOOL = {
    name: 'list_project_items',
    description: 'List items in a project with pagination',
    inputSchema: {
        type: 'object',
        properties: {
            projectId: {
                type: 'string',
                description: 'Project ID',
            },
            first: {
                type: 'number',
                description: 'Number of items to fetch (default: 20)',
                default: 20,
            },
            after: {
                type: 'string',
                description: 'Cursor for pagination',
            },
        },
        required: ['projectId'],
    },
};
const CREATE_PROJECT_ITEM_TOOL = {
    name: 'create_project_item',
    description: 'Add an existing issue to a project',
    inputSchema: {
        type: 'object',
        properties: {
            projectId: {
                type: 'string',
                description: 'Project ID',
            },
            contentId: {
                type: 'string',
                description: 'Issue or Pull Request ID to add to project',
            },
        },
        required: ['projectId', 'contentId'],
    },
};
const ADD_DRAFT_ISSUE_TOOL = {
    name: 'add_draft_issue',
    description: 'Add a draft issue to a project',
    inputSchema: {
        type: 'object',
        properties: {
            projectId: {
                type: 'string',
                description: 'Project ID',
            },
            title: {
                type: 'string',
                description: 'Draft issue title',
            },
            body: {
                type: 'string',
                description: 'Draft issue body (optional)',
            },
        },
        required: ['projectId', 'title'],
    },
};
const UPDATE_ITEM_FIELD_TOOL = {
    name: 'update_item_field',
    description: 'Update a field value for a project item',
    inputSchema: {
        type: 'object',
        properties: {
            projectId: {
                type: 'string',
                description: 'Project ID',
            },
            itemId: {
                type: 'string',
                description: 'Item ID',
            },
            fieldId: {
                type: 'string',
                description: 'Field ID',
            },
            value: {
                type: 'object',
                description: 'Field value (optionId, text, number, or date)',
                properties: {
                    optionId: { type: 'string' },
                    text: { type: 'string' },
                    number: { type: 'number' },
                    date: { type: 'string' },
                },
            },
        },
        required: ['projectId', 'itemId', 'fieldId', 'value'],
    },
};
const CREATE_ISSUE_TOOL = {
    name: 'create_issue',
    description: 'Create a new GitHub issue',
    inputSchema: {
        type: 'object',
        properties: {
            owner: {
                type: 'string',
                description: 'Repository owner',
            },
            repo: {
                type: 'string',
                description: 'Repository name',
            },
            title: {
                type: 'string',
                description: 'Issue title',
            },
            body: {
                type: 'string',
                description: 'Issue body (optional)',
            },
            assigneeIds: {
                type: 'array',
                items: { type: 'string' },
                description: 'List of assignee IDs (optional)',
            },
        },
        required: ['owner', 'repo', 'title'],
    },
};
const CREATE_ISSUE_AND_ADD_TO_PROJECT_TOOL = {
    name: 'create_issue_and_add_to_project',
    description: 'Create a new GitHub issue and add it to a project',
    inputSchema: {
        type: 'object',
        properties: {
            owner: {
                type: 'string',
                description: 'Repository owner',
            },
            repo: {
                type: 'string',
                description: 'Repository name',
            },
            projectId: {
                type: 'string',
                description: 'Project ID to add the issue to',
            },
            title: {
                type: 'string',
                description: 'Issue title',
            },
            body: {
                type: 'string',
                description: 'Issue body (optional)',
            },
            assigneeIds: {
                type: 'array',
                items: { type: 'string' },
                description: 'List of assignee IDs (optional)',
            },
        },
        required: ['owner', 'repo', 'projectId', 'title'],
    },
};
const UPDATE_ISSUE_TOOL = {
    name: 'update_issue',
    description: 'Update an existing GitHub issue',
    inputSchema: {
        type: 'object',
        properties: {
            issueId: {
                type: 'string',
                description: 'Issue ID to update',
            },
            title: {
                type: 'string',
                description: 'New issue title (optional)',
            },
            body: {
                type: 'string',
                description: 'New issue body (optional)',
            },
            state: {
                type: 'string',
                enum: ['OPEN', 'CLOSED'],
                description: 'New issue state (optional)',
            },
        },
        required: ['issueId'],
    },
};
const DELETE_PROJECT_ITEM_TOOL = {
    name: 'delete_project_item',
    description: 'Remove an item from a project',
    inputSchema: {
        type: 'object',
        properties: {
            projectId: {
                type: 'string',
                description: 'Project ID',
            },
            itemId: {
                type: 'string',
                description: 'Item ID',
            },
        },
        required: ['projectId', 'itemId'],
    },
};
// Tool handlers
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [
            LIST_PROJECTS_TOOL,
            GET_PROJECT_TOOL,
            LIST_PROJECT_ITEMS_TOOL,
            CREATE_PROJECT_ITEM_TOOL,
            ADD_DRAFT_ISSUE_TOOL,
            CREATE_ISSUE_TOOL,
            CREATE_ISSUE_AND_ADD_TO_PROJECT_TOOL,
            UPDATE_ISSUE_TOOL,
            UPDATE_ITEM_FIELD_TOOL,
            DELETE_PROJECT_ITEM_TOOL,
        ],
    };
});
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    try {
        switch (name) {
            case 'list_projects': {
                const { owner, repo } = args;
                const result = await githubClient.getProjects(owner, repo);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            case 'get_project': {
                const { projectId } = args;
                const result = await githubClient.getProjectItems(projectId, 1);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            case 'list_project_items': {
                const { projectId, first = 20, after } = args;
                const result = await githubClient.getProjectItems(projectId, first, after);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            case 'create_project_item': {
                const { projectId, contentId } = args;
                const result = await githubClient.createProjectItem(projectId, contentId);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            case 'add_draft_issue': {
                const { projectId, title, body } = args;
                const result = await githubClient.addDraftIssue(projectId, title, body);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            case 'create_issue': {
                const { owner, repo, title, body, assigneeIds } = args;
                const result = await githubClient.createIssue(owner, repo, title, body, assigneeIds);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            case 'create_issue_and_add_to_project': {
                const { owner, repo, projectId, title, body, assigneeIds } = args;
                const result = await githubClient.createIssueAndAddToProject(owner, repo, projectId, title, body, assigneeIds);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            case 'update_issue': {
                const { issueId, title, body, state } = args;
                const result = await githubClient.updateIssue(issueId, title, body, state);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            case 'update_item_field': {
                const { projectId, itemId, fieldId, value } = args;
                const result = await githubClient.updateProjectItemField(projectId, itemId, fieldId, value);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            case 'delete_project_item': {
                const { projectId, itemId } = args;
                const result = await githubClient.deleteProjectItem(projectId, itemId);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            default:
                throw new McpError(ErrorCode.MethodNotFound, `Unknown tool: ${name}`);
        }
    }
    catch (error) {
        throw new McpError(ErrorCode.InternalError, `Tool ${name} failed: ${error instanceof Error ? error.message : String(error)}`);
    }
});
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error('GitHub Projects MCP server running on stdio');
}
main().catch((error) => {
    console.error('Server error:', error);
    process.exit(1);
});
//# sourceMappingURL=index.js.map