# instant-image

A Bun.js image resizing API that accepts an image URL and returns a resized version.

## Installation

```bash
bun install
```

## Running the Server

```bash
bun run index.ts
```

The server will start on `http://localhost:3000`.

## API Endpoint

### GET /get/image

Resizes an image from a given URL to the specified dimensions.

**Query Parameters:**

| Parameter | Required | Default | Description |
|-----------|----------|---------|-------------|
| `url` | Yes | - | The URL of the image to resize |
| `w` | No | 100 | Width of the resized image in pixels |
| `h` | No | 100 | Height of the resized image in pixels |

**Example Request:**

```bash
curl "http://localhost:3000/get/image?url=https://picsum.photos/500/500&w=100&h=100" --output resized.jpg
```

**Response:**

- **Success (200):** Returns the resized image binary with appropriate Content-Type header
- **Error (400):** Returns JSON with error message for invalid parameters or failed image fetch
- **Error (500):** Returns JSON with error message for image processing failures

**Example Error Response:**

```json
{
  "error": "Missing 'url' query parameter"
}
```

## Technology Stack

- [Bun](https://bun.sh) - Fast JavaScript runtime
- [Sharp](https://sharp.pixelplumbing.com/) - High-performance image processing library
