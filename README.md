# Lab 8: Mini-Twitter Backend (Node.js + Express)

A simple REST API for posts and comments. Data is stored in memory (JavaScript arrays), so it resets when the server restarts.

## Run

```bash
npm install express
node server.js
```

The server runs on `http://localhost:3000`.

## Data models

**Post**
```json
{ "id": "1", "content": "Hello world" }
```

**Comment**
```json
{ "id": "1", "postId": "1", "content": "Nice post" }
```

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/posts` | List all posts |
| POST | `/posts` | Create a post |
| PUT | `/posts/:id` | Update a post's content |
| DELETE | `/posts/:id` | Delete a post and its comments |
| POST | `/posts/:id/comments` | Add a comment to a post |
| GET | `/posts/:id/comments` | List a post's comments |

### GET /posts
Returns all posts.

- **200 OK**
```json
[{ "id": "1", "content": "Hello world" }]
```

### POST /posts
- **Body**
```json
{ "content": "Hello world" }
```
- **201 Created**
```json
{ "id": "1", "content": "Hello world" }
```

### PUT /posts/:id
- **Body**
```json
{ "content": "Updated text" }
```
- **200 OK**
```json
{ "id": "1", "content": "Updated text" }
```
- **404 Not Found**
```json
{ "error": "Post not found" }
```

### DELETE /posts/:id
Deletes the post and all of its comments.

- **204 No Content** (empty body)
- **404 Not Found**
```json
{ "error": "Post not found" }
```

### POST /posts/:id/comments
- **Body**
```json
{ "content": "Nice post" }
```
- **201 Created**
```json
{ "id": "1", "postId": "1", "content": "Nice post" }
```
- **404 Not Found**
```json
{ "error": "Post not found" }
```

### GET /posts/:id/comments
- **200 OK**
```json
[{ "id": "1", "postId": "1", "content": "Nice post" }]
```
- **404 Not Found**
```json
{ "error": "Post not found" }
```
