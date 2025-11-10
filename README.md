# GitHub Projects MCP Server

A Model Context Protocol (MCP) server for GitHub Projects v2 task management.

## Features

- **Project Management**: List and retrieve GitHub Projects v2
- **Item Operations**: CRUD operations for project items (issues, draft issues, PRs)
- **Field Updates**: Update custom fields including status, dates, text, numbers
- **Pagination**: Support for large projects with cursor-based pagination
- **Type Safety**: Full TypeScript support with Zod validation

## Installation

```bash
npm install
npm run build
```

## Usage

### Environment Variables

Required:
- `GITHUB_TOKEN`: Personal access token with `repo` and `project` scopes

### Running the Server

```bash
# Development
npm run dev

# Production
npm run start
```

### MCP Configuration

Add to your MCP client configuration (e.g., Windsurf/Cascade):

```json
{
  "mcpServers": {
    "github-projects": {
      "command": "node",
      "args": ["path/to/projects-mcp/dist/index.js"],
      "env": {
        "GITHUB_TOKEN": "your-github-token"
      }
    }
  }
}
```

## Available Tools

### list_projects
List GitHub Projects v2 for a repository.

Parameters:
- `owner`: Repository owner
- `repo`: Repository name

### get_project
Get detailed information about a specific project.

Parameters:
- `projectId`: Project ID

### list_project_items
List items in a project with pagination.

Parameters:
- `projectId`: Project ID
- `first`: Number of items to fetch (default: 20)
- `after`: Cursor for pagination

### create_project_item
Add an existing issue to a project.

Parameters:
- `projectId`: Project ID
- `contentId`: Issue or Pull Request ID to add to project

### add_draft_issue
Add a draft issue to a project.

Parameters:
- `projectId`: Project ID
- `title`: Draft issue title
- `body`: Draft issue body (optional)

### update_item_field
Update a field value for a project item.

Parameters:
- `projectId`: Project ID
- `itemId`: Item ID
- `fieldId`: Field ID
- `value`: Field value (optionId, text, number, or date)

### delete_project_item
Remove an item from a project.

Parameters:
- `projectId`: Project ID
- `itemId`: Item ID

## Examples

### List projects for a repository
```bash
# Via MCP client
list_projects(owner="Kohsuk3", repo="p-sensor")
```

### Add a draft issue to backlog
```bash
add_draft_issue(
  projectId="your-project-id",
  title="Implement new feature",
  body="Description of the feature to implement"
)
```

### Update item status
```bash
update_item_field(
  projectId="your-project-id",
  itemId="item-id",
  fieldId="status-field-id",
  value={ optionId: "in-progress-option-id" }
)
```

## Development

```bash
# Install dependencies
npm install

# Build TypeScript
npm run build

# Run in development mode
npm run dev
```

## License

MIT
