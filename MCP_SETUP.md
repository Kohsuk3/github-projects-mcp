# MCP クライアント設定ガイド

## Windsurf/Cascade への登録手順

### 1. GitHub トークンの準備

1. GitHub にアクセスし、Settings > Developer settings > Personal access tokens に移動
2. Generate new token をクリック
3. 以下のスコープを付与:
   - `repo` (リポジトリ操作)
   - `project` (Projects 操作)
   - `read:org` (組織情報読み取り - 必要な場合)
4. トークンをコピーして安全に保存

### 2. MCP 設定ファイルの更新

`.windsurf/mcp-settings.json` を作成・更新:

```json
{
  "mcpServers": {
    "github-projects": {
      "command": "node",
      "args": ["/Users/saito-kosuke/Documents/p-sensor/projects-mcp/dist/index.js"],
      "env": {
        "GITHUB_TOKEN": "ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
      }
    }
  }
}
```

**重要**: `YOUR_GITHUB_TOKEN_HERE` を実際の GitHub トークンに置き換えてください。

### 3. MCP サーバーのビルド確認

```bash
cd /Users/saito-kosuke/Documents/p-sensor/projects-mcp
npm run build
```

### 4. Windsurf/Cascade の再起動

1. Windsurf/Cascade を再起動
2. MCP サーバーが自動的に読み込まれる

### 5. 接続確認

Cascade で以下のツールが利用可能か確認:

- `list_projects`
- `get_project` 
- `list_project_items`
- `create_project_item`
- `add_draft_issue`
- `update_item_field`
- `delete_project_item`

## テスト手順

### 基本操作テスト

1. **プロジェクト一覧取得**:
   ```
   list_projects(owner="Kohsuk3", repo="p-sensor")
   ```

2. **プロジェクトアイテム一覧取得**:
   ```
   list_project_items(projectId="YOUR_PROJECT_ID")
   ```

3. **ドラフト Issue 追加**:
   ```
   add_draft_issue(
     projectId="YOUR_PROJECT_ID",
     title="テストタスク",
     body="MCP 経由で追加したテストタスクです"
   )
   ```

4. **ステータス更新**:
   ```
   update_item_field(
     projectId="YOUR_PROJECT_ID",
     itemId="ITEM_ID",
     fieldId="STATUS_FIELD_ID", 
     value={ optionId: "IN_PROGRESS_OPTION_ID" }
   )
   ```

## トラブルシューティング

### 一般的なエラー

1. **サーバーが見つからない**:
   - パスが正しいか確認 (`/Users/saito-kosuke/Documents/p-sensor/projects-mcp/dist/index.js`)
   - `npm run build` が成功しているか確認

2. **認証エラー**:
   - GitHub トークンが正しいか確認
   - 必要なスコープが付与されているか確認

3. **権限エラー**:
   - プロジェクトへのアクセス権限があるか確認
   - トークンに `project` スコープが含まれているか確認

### デバッグ方法

1. ターミナルで直接サーバーを実行:
   ```bash
   cd /Users/saito-kosuke/Documents/p-sensor/projects-mcp
   GITHUB_TOKEN=your_token npm run start
   ```

2. エラーログを確認して詳細なエラー情報を取得

## セキュリティ注意

- GitHub トークンをリポジトリにコミットしないでください
- トークンは定期的に更新してください
- 最小権限の原則でスコープを設定してください
