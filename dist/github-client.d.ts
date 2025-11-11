export interface GitHubClientOptions {
    token: string;
}
export declare class GitHubClient {
    private token;
    constructor(options: GitHubClientOptions);
    private graphqlRequest;
    getProjects(owner: string, repo: string): Promise<any>;
    getProjectItems(projectId: string, first?: number, after?: string): Promise<any>;
    createProjectItem(projectId: string, contentId: string): Promise<any>;
    addDraftIssue(projectId: string, title: string, body?: string): Promise<any>;
    updateProjectItemField(projectId: string, itemId: string, fieldId: string, value: {
        singleSelectOptionId?: string;
        text?: string;
        number?: number;
        date?: string;
    }): Promise<any>;
    createIssue(owner: string, repo: string, title: string, body?: string, assigneeIds?: string[]): Promise<any>;
    createIssueAndAddToProject(owner: string, repo: string, projectId: string, title: string, body?: string, assigneeIds?: string[]): Promise<{
        issue: any;
        projectItem: any;
    }>;
    updateIssue(issueId: string, title?: string, body?: string, state?: 'OPEN' | 'CLOSED'): Promise<any>;
    deleteProjectItem(projectId: string, itemId: string): Promise<any>;
}
//# sourceMappingURL=github-client.d.ts.map