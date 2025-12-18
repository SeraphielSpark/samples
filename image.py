from google import genai

# Initialize client directly with API key
client = genai.Client(api_key="AIzaSyB13-IU1_eOxYtX9UHcYsuvnk0ruuyHsOQ")

# Example: generate text
prompt = "Write a short poem about a cat sitting on a window."
response = client.generate_text(
    model="gemini-1.5",  # choose the text model
    prompt=prompt,
    temperature=0.7
)

print(response.output_text)

# Example: generate image
image_prompt = "A futuristic city at sunset, cyberpunk style, highly detailed"
image_response = client.generate_image(
    model="gemini-1.5-image",  # choose the image model
    prompt=image_prompt,
    size="1024x1024"
)

# Save the generated image
with open("generated_image.png", "wb") as f:
    f.write(image_response.image_bytes)
