import { request } from '@octokit/request';
import { GET_PROJECTS, GET_PROJECT_ITEMS, CREATE_PROJECT_ITEM, UPDATE_PROJECT_ITEM_FIELD, ADD_PROJECT_ITEM, CREATE_ISSUE, UPDATE_ISSUE, DELETE_PROJECT_ITEM } from './graphql.js';
export class GitHubClient {
    token;
    constructor(options) {
        this.token = options.token;
    }
    async graphqlRequest(query, variables = {}) {
        try {
            const response = await request('POST /graphql', {
                headers: {
                    authorization: `token ${this.token}`,
                    'Content-Type': 'application/json',
                },
                query,
                variables,
            });
            return response.data;
        }
        catch (error) {
            throw new Error(`GraphQL request failed: ${error}`);
        }
    }
    async getProjects(owner, repo) {
        try {
            const result = await this.graphqlRequest(GET_PROJECTS, { owner, repo });
            return result;
        }
        catch (error) {
            throw new Error(`Failed to fetch projects: ${error}`);
        }
    }
    async getProjectItems(projectId, first = 20, after) {
        try {
            const result = await this.graphqlRequest(GET_PROJECT_ITEMS, { projectId, first, after });
            return result;
        }
        catch (error) {
            throw new Error(`Failed to fetch project items: ${error}`);
        }
    }
    async createProjectItem(projectId, contentId) {
        try {
            const result = await this.graphqlRequest(CREATE_PROJECT_ITEM, {
                input: {
                    projectId,
                    contentId,
                }
            });
            return result;
        }
        catch (error) {
            throw new Error(`Failed to create project item: ${error}`);
        }
    }
    async addDraftIssue(projectId, title, body) {
        try {
            const result = await this.graphqlRequest(ADD_PROJECT_ITEM, {
                input: {
                    projectId,
                    title,
                    body,
                }
            });
            return result;
        }
        catch (error) {
            throw new Error(`Failed to add draft issue: ${error}`);
        }
    }
    async updateProjectItemField(projectId, itemId, fieldId, value) {
        try {
            const result = await this.graphqlRequest(UPDATE_PROJECT_ITEM_FIELD, {
                input: {
                    projectId,
                    itemId,
                    fieldId,
                    value,
                }
            });
            return result;
        }
        catch (error) {
            throw new Error(`Failed to update project item field: ${error}`);
        }
    }
    async createIssue(owner, repo, title, body, assigneeIds) {
        try {
            // First get repository ID
            const repoQuery = `
        query GetRepository($owner: String!, $name: String!) {
          repository(owner: $owner, name: $name) {
            id
          }
        }
      `;
            const repoResult = await this.graphqlRequest(repoQuery, { owner, name: repo });
            const repositoryId = repoResult.data.repository.id;
            // Then create the issue
            const result = await this.graphqlRequest(CREATE_ISSUE, {
                repositoryId,
                title,
                body,
                assigneeIds,
            });
            return result;
        }
        catch (error) {
            throw new Error(`Failed to create issue: ${error}`);
        }
    }
    async createIssueAndAddToProject(owner, repo, projectId, title, body, assigneeIds) {
        try {
            // First create the issue
            const issueResult = await this.createIssue(owner, repo, title, body, assigneeIds);
            const issueId = issueResult.data.createIssue.issue.id;
            // Then add it to the project
            const projectResult = await this.createProjectItem(projectId, issueId);
            return {
                issue: issueResult.data.createIssue.issue,
                projectItem: projectResult.data.addProjectV2ItemById.item
            };
        }
        catch (error) {
            throw new Error(`Failed to create issue and add to project: ${error}`);
        }
    }
    async updateIssue(issueId, title, body, state) {
        try {
            const result = await this.graphqlRequest(UPDATE_ISSUE, {
                id: issueId,
                title,
                body,
                state,
            });
            return result;
        }
        catch (error) {
            throw new Error(`Failed to update issue: ${error}`);
        }
    }
    async deleteProjectItem(projectId, itemId) {
        try {
            const result = await this.graphqlRequest(DELETE_PROJECT_ITEM, {
                input: {
                    projectId,
                    itemId,
                }
            });
            return result;
        }
        catch (error) {
            throw new Error(`Failed to delete project item: ${error}`);
        }
    }
}
//# sourceMappingURL=github-client.js.map