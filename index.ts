import sharp from "sharp";

const server = Bun.serve({
  port: 3000,
  async fetch(req) {
    const url = new URL(req.url);

    if (url.pathname === "/get/image" && req.method === "GET") {
      const width = url.searchParams.get("w");
      const height = url.searchParams.get("h");
      const imageUrl = url.searchParams.get("url");

      if (!imageUrl) {
        return new Response(
          JSON.stringify({ error: "Missing 'url' query parameter" }),
          {
            status: 400,
            headers: { "Content-Type": "application/json" },
          }
        );
      }

      const w = width ? parseInt(width, 10) : 100;
      const h = height ? parseInt(height, 10) : 100;

      if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) {
        return new Response(
          JSON.stringify({ error: "Invalid width or height. Must be positive integers." }),
          {
            status: 400,
            headers: { "Content-Type": "application/json" },
          }
        );
      }

      try {
        const imageResponse = await fetch(imageUrl);

        if (!imageResponse.ok) {
          return new Response(
            JSON.stringify({ error: `Failed to fetch image: ${imageResponse.statusText}` }),
            {
              status: 400,
              headers: { "Content-Type": "application/json" },
            }
          );
        }

        const imageBuffer = await imageResponse.arrayBuffer();
        const resizedImage = await sharp(Buffer.from(imageBuffer))
          .resize(w, h)
          .toBuffer();

        const contentType = imageResponse.headers.get("content-type") || "image/jpeg";

        return new Response(resizedImage, {
          status: 200,
          headers: {
            "Content-Type": contentType,
            "Cache-Control": "public, max-age=3600",
          },
        });
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Unknown error";
        return new Response(
          JSON.stringify({ error: `Failed to process image: ${errorMessage}` }),
          {
            status: 500,
            headers: { "Content-Type": "application/json" },
          }
        );
      }
    }

    return new Response(
      JSON.stringify({
        message: "Image Resize API",
        usage: "GET /get/image?url=<image_url>&w=<width>&h=<height>",
        example: "/get/image?url=https://example.com/image.jpg&w=100&h=100",
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  },
});

console.log(`Server running at http://localhost:${server.port}`);
