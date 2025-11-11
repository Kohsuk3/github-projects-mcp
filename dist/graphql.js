export const GET_PROJECTS = `
  query GetProjects($owner: String!, $repo: String!) {
    repository(owner: $owner, name: $repo) {
      projectsV2(first: 20) {
        nodes {
          id
          title
          closed
          createdAt
          updatedAt
          owner {
            ... on Organization {
              login
            }
            ... on User {
              login
            }
          }
          fields(first: 50) {
            nodes {
              ... on ProjectV2Field {
                id
                name
                dataType
              }
              ... on ProjectV2SingleSelectField {
                id
                name
                dataType
                options {
                  id
                  name
                }
              }
            }
          }
        }
      }
    }
  }
`;
export const GET_PROJECT_ITEMS = `
  query GetProjectItems($projectId: ID!, $first: Int!, $after: String) {
    node(id: $projectId) {
      ... on ProjectV2 {
        items(first: $first, after: $after) {
          pageInfo {
            hasNextPage
            endCursor
          }
          nodes {
            id
            content {
              ... on Issue {
                id
                title
                body
                state
                assignees(first: 10) {
                  nodes {
                    login
                  }
                }
                labels(first: 20) {
                  nodes {
                    name
                  }
                }
              }
              ... on PullRequest {
                id
                title
                body
                state
                assignees(first: 10) {
                  nodes {
                    login
                  }
                }
                labels(first: 20) {
                  nodes {
                    name
                  }
                }
              }
              ... on DraftIssue {
                id
                title
                body
                assignees(first: 10) {
                  nodes {
                    login
                  }
                }
              }
            }
            fieldValues(first: 20) {
              nodes {
                ... on ProjectV2ItemFieldSingleSelectValue {
                  field {
                    ... on ProjectV2SingleSelectField {
                      id
                      name
                      dataType
                    }
                  }
                  optionId
                  name
                }
                ... on ProjectV2ItemFieldTextValue {
                  field {
                    ... on ProjectV2Field {
                      id
                      name
                      dataType
                    }
                  }
                  text
                }
                ... on ProjectV2ItemFieldNumberValue {
                  field {
                    ... on ProjectV2Field {
                      id
                      name
                      dataType
                    }
                  }
                  number
                }
                ... on ProjectV2ItemFieldDateValue {
                  field {
                    ... on ProjectV2Field {
                      id
                      name
                      dataType
                    }
                  }
                  date
                }
              }
            }
          }
        }
      }
    }
  }
`;
export const CREATE_PROJECT_ITEM = `
  mutation CreateProjectItem($input: AddProjectV2ItemByIdInput!) {
    addProjectV2ItemById(input: $input) {
      item {
        id
        content {
          ... on Issue {
            id
            title
            body
            state
          }
          ... on DraftIssue {
            id
            title
            body
          }
        }
      }
    }
  }
`;
export const UPDATE_PROJECT_ITEM_FIELD = `
  mutation UpdateProjectItemField($input: UpdateProjectV2ItemFieldValueInput!) {
    updateProjectV2ItemFieldValue(input: $input) {
      projectV2Item {
        id
        fieldValues(first: 20) {
          nodes {
            ... on ProjectV2ItemFieldSingleSelectValue {
              field {
                ... on ProjectV2SingleSelectField {
                  id
                  name
                  dataType
                }
              }
              optionId
              name
            }
            ... on ProjectV2ItemFieldTextValue {
              field {
                ... on ProjectV2Field {
                  id
                  name
                  dataType
                }
              }
              text
            }
            ... on ProjectV2ItemFieldNumberValue {
              field {
                ... on ProjectV2Field {
                  id
                  name
                  dataType
                }
              }
              number
            }
            ... on ProjectV2ItemFieldDateValue {
              field {
                ... on ProjectV2Field {
                  id
                  name
                  dataType
                }
              }
              date
            }
          }
        }
      }
    }
  }
`;
export const ADD_PROJECT_ITEM = `
  mutation AddProjectItem($input: AddProjectV2DraftIssueInput!) {
    addProjectV2DraftIssue(input: $input) {
      projectItem {
        id
        content {
          ... on DraftIssue {
            id
            title
            body
          }
        }
      }
    }
  }
`;
export const CREATE_ISSUE = `
  mutation CreateIssue($repositoryId: ID!, $title: String!, $body: String, $assigneeIds: [ID!]) {
    createIssue(input: {repositoryId: $repositoryId, title: $title, body: $body, assigneeIds: $assigneeIds}) {
      issue {
        id
        number
        title
        body
        state
        url
      }
    }
  }
`;
export const UPDATE_ISSUE = `
  mutation UpdateIssue($id: ID!, $title: String, $body: String, $state: IssueState) {
    updateIssue(input: {id: $id, title: $title, body: $body, state: $state}) {
      issue {
        id
        number
        title
        body
        state
        url
      }
    }
  }
`;
export const DELETE_PROJECT_ITEM = `
  mutation DeleteProjectItem($input: DeleteProjectV2ItemInput!) {
    deleteProjectV2Item(input: $input) {
      deletedItemId
    }
  }
`;
//# sourceMappingURL=graphql.js.map