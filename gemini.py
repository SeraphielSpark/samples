# file: creatorsai_image_generator_pro.py
import flet as ft
from flet import Page, Column, Row, TextField, ElevatedButton, Image, IconButton, Icons, Text
import base64
import uuid
import os
from google import genai
from dotenv import load_dotenv

# --- Load environment variables ---
load_dotenv()
GOOGLE_API_KEY = 'AIzaSyB13-IU1_eOxYtX9UHcYsuvnk0ruuyHsOQ' #os.environ.get("GOOGLE_API_KEY") or "YOUR_API_KEY_HERE"

if not GOOGLE_API_KEY:
    raise RuntimeError("Please set your GOOGLE_API_KEY in environment variables or .env")

# --- Initialize Gemini Client ---
client = genai.Client(api_key=GOOGLE_API_KEY)

# --- Flet App ---
def main(page: Page):
    page.title = "🎨 CreatorsAI Pro Image Generator"
    page.window_width = 900
    page.window_height = 700
    page.bgcolor = "#fdf6f0"
    page.padding = 20
    page.scroll = "auto"

    page.add(ft.Text("🎨 CreatorsAI Pro Image Generator", size=30, weight="bold", color="#ff6f61"))

    prompt_input = TextField(
        label="Enter your prompt",
        hint_text="Describe the image you want...",
        expand=True,
        autofocus=True,
        border_color="#ff6f61",
        focused_border_color="#ff6f61",
    )

    images_container = Column(expand=True, spacing=15)

    def download_image(img_data_url):
        """Download image locally from base64 URL"""
        header, encoded = img_data_url.split(",", 1)
        data = base64.b64decode(encoded)
        filename = f"image_{uuid.uuid4().hex[:8]}.png"
        with open(filename, "wb") as f:
            f.write(data)
        page.snack_bar = ft.SnackBar(ft.Text(f"✅ Image saved as {filename}"))
        page.snack_bar.open = True
        page.update()

    def on_generate_click(e):
        prompt = prompt_input.value.strip()
        if not prompt:
            return

        generate_btn.disabled = True
        page.update()

        try:
            # --- Gemini Pro Image Generation ---
            response = client.models.generate_content(
                model="gemini-2.5-pro-image",
                contents=[{
                    "prompt": prompt,
                    "image_format": "PNG",
                    "max_output_tokens": 2048  # higher token for pro images
                }]
            )

            # Extract base64 image
            image_b64 = response.candidates[0].content[0].image
            if not image_b64:
                raise ValueError("No image data found in Gemini Pro response.")

            img_url = f"data:image/png;base64,{image_b64}"

            # --- Create Image Card ---
            image_card = Column(
                [
                    Image(src=img_url, width=400, height=400, fit="contain"),
                    Row(
                        [
                            IconButton(
                                Icons.COPY,
                                tooltip="Copy prompt",
                                on_click=lambda _: page.set_clipboard(prompt)
                            ),
                            IconButton(
                                Icons.SHARE,
                                tooltip="Copy image URL",
                                on_click=lambda _: page.set_clipboard(img_url)
                            ),
                            IconButton(
                                Icons.FILE_DOWNLOAD,
                                tooltip="Download image",
                                on_click=lambda _: download_image(img_url)
                            ),
                        ],
                        spacing=10,
                        alignment="center"
                    )
                ],
                padding=10,
                border_radius=10,
                bgcolor="#fff3f0",
                alignment="center",
                spacing=5,
            )

            images_container.controls.insert(0, image_card)
            page.update()
            prompt_input.value = ""

        except Exception as err:
            page.add(Text(f"❌ Error: {err}", color="red"))
        finally:
            generate_btn.disabled = False
            page.update()

    generate_btn = ElevatedButton(
        "Generate Pro Image",
        bgcolor="#ff6f61",
        color="white",
        on_click=on_generate_click
    )

    # --- Layout ---
    page.add(
        Row([prompt_input, generate_btn], alignment="spaceBetween", vertical_alignment="center", expand=True),
        ft.Divider(thickness=2, color="#ff6f61"),
        images_container
    )

# --- Run App ---
ft.app(target=main, view=ft.WEB_BROWSER)
