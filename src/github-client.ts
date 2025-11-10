import { request } from '@octokit/request';
import { 
  GET_PROJECTS, 
  GET_PROJECT_ITEMS, 
  CREATE_PROJECT_ITEM, 
  UPDATE_PROJECT_ITEM_FIELD,
  ADD_PROJECT_ITEM,
  CREATE_ISSUE,
  UPDATE_ISSUE,
  DELETE_PROJECT_ITEM
} from './graphql.js';

export interface GitHubClientOptions {
  token: string;
}

export class GitHubClient {
  private token: string;

  constructor(options: GitHubClientOptions) {
    this.token = options.token;
  }

  private async graphqlRequest(query: string, variables: any = {}) {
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
    } catch (error) {
      throw new Error(`GraphQL request failed: ${error}`);
    }
  }

  async getProjects(owner: string, repo: string) {
    try {
      const result = await this.graphqlRequest(GET_PROJECTS, { owner, repo });
      return result;
    } catch (error) {
      throw new Error(`Failed to fetch projects: ${error}`);
    }
  }

  async getProjectItems(projectId: string, first: number = 20, after?: string) {
    try {
      const result = await this.graphqlRequest(GET_PROJECT_ITEMS, { projectId, first, after });
      return result;
    } catch (error) {
      throw new Error(`Failed to fetch project items: ${error}`);
    }
  }

  async createProjectItem(projectId: string, contentId: string) {
    try {
      const result = await this.graphqlRequest(CREATE_PROJECT_ITEM, {
        input: {
          projectId,
          contentId,
        }
      });
      return result;
    } catch (error) {
      throw new Error(`Failed to create project item: ${error}`);
    }
  }

  async addDraftIssue(projectId: string, title: string, body?: string) {
    try {
      const result = await this.graphqlRequest(ADD_PROJECT_ITEM, {
        input: {
          projectId,
          title,
          body,
        }
      });
      return result;
    } catch (error) {
      throw new Error(`Failed to add draft issue: ${error}`);
    }
  }

  async updateProjectItemField(
    projectId: string, 
    itemId: string, 
    fieldId: string, 
    value: { singleSelectOptionId?: string; text?: string; number?: number; date?: string }
  ) {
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
    } catch (error) {
      throw new Error(`Failed to update project item field: ${error}`);
    }
  }

  async createIssue(owner: string, repo: string, title: string, body?: string, assigneeIds?: string[]) {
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
    } catch (error) {
      throw new Error(`Failed to create issue: ${error}`);
    }
  }

  async createIssueAndAddToProject(owner: string, repo: string, projectId: string, title: string, body?: string, assigneeIds?: string[]) {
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
    } catch (error) {
      throw new Error(`Failed to create issue and add to project: ${error}`);
    }
  }

  async updateIssue(issueId: string, title?: string, body?: string, state?: 'OPEN' | 'CLOSED') {
    try {
      const result = await this.graphqlRequest(UPDATE_ISSUE, {
        id: issueId,
        title,
        body,
        state,
      });
      return result;
    } catch (error) {
      throw new Error(`Failed to update issue: ${error}`);
    }
  }

  async deleteProjectItem(projectId: string, itemId: string) {
    try {
      const result = await this.graphqlRequest(DELETE_PROJECT_ITEM, {
        input: {
          projectId,
          itemId,
        }
      });
      return result;
    } catch (error) {
      throw new Error(`Failed to delete project item: ${error}`);
    }
  }
}
