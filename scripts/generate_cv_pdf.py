"""Generate the canonical one-page CV PDF from src/content/cv.json."""

from __future__ import annotations

import json
import shutil
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader


ROOT = Path(__file__).resolve().parents[1]
CONTENT_PATH = ROOT / "src" / "content" / "cv.json"
PHOTO_PATH = ROOT / "src" / "assets" / "jose-miguel-diaz-profile.png"
OUTPUT_PATH = ROOT / "output" / "pdf" / "jose-miguel-diaz-cv.pdf"
PUBLIC_PATH = ROOT / "public" / "cv" / "jose-miguel-diaz-cv.pdf"

FONT_REGULAR = "SegoeUI"
FONT_SEMIBOLD = "SegoeUI-Semibold"
FONT_BOLD = "SegoeUI-Bold"

INK = HexColor("#172334")
TEXT = HexColor("#43566B")
MUTED = HexColor("#657B92")
BLUE = HexColor("#285D91")
BLUE_BRIGHT = HexColor("#2E79B9")
RULE = HexColor("#DDE5EC")
SIDEBAR = HexColor("#F2F6FA")
CHIP = HexColor("#E8F0F7")


def clean(value: str) -> str:
    """Use PDF-safe punctuation while preserving Spanish text."""
    return (
        value.replace(" · ", " | ")
        .replace("–", "-")
        .replace("—", "-")
        .replace("→", "->")
    )


def register_fonts() -> None:
    fonts = {
        FONT_REGULAR: Path("C:/Windows/Fonts/segoeui.ttf"),
        FONT_SEMIBOLD: Path("C:/Windows/Fonts/seguisb.ttf"),
        FONT_BOLD: Path("C:/Windows/Fonts/segoeuib.ttf"),
    }
    for name, path in fonts.items():
        if not path.exists():
            raise FileNotFoundError(f"Required font not found: {path}")
        pdfmetrics.registerFont(TTFont(name, str(path)))


def wrap_lines(text: str, font: str, size: float, width: float) -> list[str]:
    words = clean(text).split()
    lines: list[str] = []
    current = ""
    for word in words:
        candidate = f"{current} {word}".strip()
        if not current or pdfmetrics.stringWidth(candidate, font, size) <= width:
            current = candidate
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def draw_wrapped(
    pdf: canvas.Canvas,
    text: str,
    x: float,
    y: float,
    width: float,
    *,
    font: str = FONT_REGULAR,
    size: float = 8.4,
    leading: float = 11.2,
    color=TEXT,
) -> float:
    pdf.setFont(font, size)
    pdf.setFillColor(color)
    for line in wrap_lines(text, font, size, width):
        pdf.drawString(x, y, line)
        y -= leading
    return y


def draw_label(pdf: canvas.Canvas, text: str, x: float, y: float) -> None:
    pdf.setFillColor(MUTED)
    pdf.setFont(FONT_BOLD, 6.5)
    pdf.drawString(x, y, clean(text).upper())


def draw_link(
    pdf: canvas.Canvas,
    label: str,
    url: str,
    x: float,
    y: float,
    *,
    size: float = 8.0,
    font: str = FONT_SEMIBOLD,
    color=BLUE,
) -> float:
    label = clean(label)
    pdf.setFont(font, size)
    pdf.setFillColor(color)
    pdf.drawString(x, y, label)
    width = pdfmetrics.stringWidth(label, font, size)
    pdf.linkURL(url, (x, y - 2, x + width, y + size + 1), relative=0, thickness=0)
    return width


def draw_photo(pdf: canvas.Canvas, x: float, y: float, size: float) -> None:
    image = ImageReader(str(PHOTO_PATH))
    image_width, image_height = image.getSize()
    scale = max(size / image_width, size / image_height)
    draw_width = image_width * scale
    draw_height = image_height * scale

    pdf.saveState()
    clip = pdf.beginPath()
    clip.circle(x + size / 2, y + size / 2, size / 2)
    pdf.clipPath(clip, stroke=0, fill=0)
    pdf.drawImage(
        image,
        x - (draw_width - size) / 2,
        y - (draw_height - size) / 2,
        width=draw_width,
        height=draw_height,
        mask="auto",
    )
    pdf.restoreState()
    pdf.setStrokeColor(HexColor("#D4DEE7"))
    pdf.setLineWidth(1)
    pdf.circle(x + size / 2, y + size / 2, size / 2, stroke=1, fill=0)


def draw_project(
    pdf: canvas.Canvas,
    project: dict,
    x: float,
    y: float,
    width: float,
) -> float:
    accent = BLUE_BRIGHT if project["featured"] else HexColor("#AFC2D4")
    pdf.setStrokeColor(accent)
    pdf.setLineWidth(2.2)
    pdf.line(x, y + 3, x, y - 72)

    draw_label(pdf, project["label"], x + 11, y)
    y -= 18
    name = clean(project["name"])
    pdf.setFillColor(INK)
    pdf.setFont(FONT_BOLD, 12.2)
    pdf.drawString(x + 11, y, name)
    name_width = pdfmetrics.stringWidth(name, FONT_BOLD, 12.2)
    pdf.linkURL(
        project["url"],
        (x + 11, y - 2, x + 11 + name_width, y + 13),
        relative=0,
        thickness=0,
    )

    y -= 17
    y = draw_wrapped(
        pdf,
        project["summary"],
        x + 11,
        y,
        width - 11,
        size=8.2,
        leading=10.8,
    )
    y -= 2

    stack = clean(" | ".join(project["stack"]))
    pdf.setFillColor(BLUE)
    pdf.setFont(FONT_SEMIBOLD, 7.1)
    for line in wrap_lines(stack, FONT_SEMIBOLD, 7.1, width - 11):
        pdf.drawString(x + 11, y, line)
        y -= 9.3

    return y - 17


def generate() -> None:
    register_fonts()
    content = json.loads(CONTENT_PATH.read_text(encoding="utf-8"))
    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    PUBLIC_PATH.parent.mkdir(parents=True, exist_ok=True)

    page_width, page_height = A4
    pdf = canvas.Canvas(str(OUTPUT_PATH), pagesize=A4, pageCompression=1)
    pdf.setTitle(f"CV - {content['name']}")
    pdf.setAuthor(content["name"])
    pdf.setSubject(clean(content["title"]))
    pdf.setCreator("JMDCore CV generator")

    sidebar_width = 190
    sidebar_x = 0
    side_left = 30
    side_width = 130
    main_left = 218
    main_width = page_width - main_left - 34

    pdf.setFillColor(HexColor("#FFFFFF"))
    pdf.rect(0, 0, page_width, page_height, stroke=0, fill=1)
    pdf.setFillColor(SIDEBAR)
    pdf.rect(sidebar_x, 0, sidebar_width, page_height, stroke=0, fill=1)
    pdf.setFillColor(BLUE)
    pdf.rect(0, page_height - 7, page_width, 7, stroke=0, fill=1)

    draw_photo(pdf, 61, 735, 68)
    pdf.setFillColor(INK)
    pdf.setFont(FONT_BOLD, 9.0)
    pdf.drawCentredString(95, 720, "JMDCORE")
    pdf.setFillColor(MUTED)
    pdf.setFont(FONT_SEMIBOLD, 6.5)
    pdf.drawCentredString(95, 708, "SOFTWARE | IA | AUTOMATIZACION")

    draw_label(pdf, "CURRICULUM PROFESIONAL", main_left, 793)
    pdf.setFillColor(INK)
    pdf.setFont(FONT_BOLD, 25)
    pdf.drawString(main_left, 758, clean(content["name"]))
    title_y = draw_wrapped(
        pdf,
        content["title"],
        main_left,
        736,
        main_width,
        font=FONT_SEMIBOLD,
        size=10.5,
        leading=13.5,
        color=BLUE,
    )
    pdf.setFillColor(MUTED)
    pdf.setFont(FONT_REGULAR, 8.5)
    pdf.drawString(main_left, title_y - 1, clean(content["location"]))
    pdf.setStrokeColor(RULE)
    pdf.setLineWidth(0.8)
    pdf.line(main_left, title_y - 17, page_width - 34, title_y - 17)

    side_y = 678
    draw_label(pdf, "PERFIL", side_left, side_y)
    side_y = draw_wrapped(
        pdf,
        content["summary"],
        side_left,
        side_y - 19,
        side_width,
        size=8.3,
        leading=11.6,
    )
    side_y -= 17
    pdf.setStrokeColor(RULE)
    pdf.line(side_left, side_y, sidebar_width - 22, side_y)

    side_y -= 28
    draw_label(pdf, "STACK TECNICO", side_left, side_y)
    side_y -= 20
    for group in content["skillGroups"]:
        pdf.setFillColor(INK)
        pdf.setFont(FONT_BOLD, 7.8)
        pdf.drawString(side_left, side_y, clean(group["title"]))
        side_y = draw_wrapped(
            pdf,
            " | ".join(group["items"]),
            side_left,
            side_y - 13,
            side_width,
            size=7.4,
            leading=10,
        )
        side_y -= 10

    pdf.setStrokeColor(RULE)
    pdf.line(side_left, side_y, sidebar_width - 22, side_y)
    side_y -= 27
    draw_label(pdf, "FORMACION", side_left, side_y)
    side_y = draw_wrapped(
        pdf,
        content["education"]["title"],
        side_left,
        side_y - 19,
        side_width,
        font=FONT_BOLD,
        size=8.2,
        leading=11,
        color=INK,
    )
    side_y = draw_wrapped(
        pdf,
        content["education"]["institution"],
        side_left,
        side_y - 3,
        side_width,
        size=7.4,
        leading=10,
    )
    pdf.setFillColor(BLUE)
    pdf.setFont(FONT_SEMIBOLD, 7.4)
    pdf.drawString(side_left, side_y - 2, clean(content["education"]["status"]))

    side_y -= 37
    draw_label(pdf, "CREDENCIAL VERIFICADA", side_left, side_y)
    side_y = draw_wrapped(
        pdf,
        content["credential"]["title"],
        side_left,
        side_y - 19,
        side_width,
        font=FONT_BOLD,
        size=8.2,
        leading=11,
        color=INK,
    )
    draw_link(
        pdf,
        content["credential"]["issuer"],
        content["credential"]["url"],
        side_left,
        side_y - 2,
        size=7.5,
    )

    contact_y = 122
    pdf.setStrokeColor(RULE)
    pdf.line(side_left, contact_y + 25, sidebar_width - 22, contact_y + 25)
    draw_label(pdf, "CONTACTO", side_left, contact_y)
    draw_link(pdf, content["contact"]["email"], f"mailto:{content['contact']['email']}", side_left, contact_y - 19, size=7.3)
    draw_link(pdf, "github.com/JMDcore", content["contact"]["github"], side_left, contact_y - 35, size=7.3)
    draw_link(pdf, "linkedin.com/in/jmdcore", content["contact"]["linkedin"], side_left, contact_y - 51, size=7.3)

    project_y = title_y - 52
    draw_label(pdf, "TRABAJO SELECCIONADO", main_left, project_y)
    pdf.setFillColor(INK)
    pdf.setFont(FONT_BOLD, 16)
    pdf.drawString(main_left, project_y - 24, "Proyectos seleccionados")
    project_y -= 49
    for project in content["projects"]:
        project_y = draw_project(pdf, project, main_left, project_y, main_width)

    if project_y < 55:
        raise RuntimeError(f"CV content overflowed the page (final y={project_y:.1f})")

    pdf.setStrokeColor(RULE)
    pdf.line(main_left, 39, page_width - 34, 39)
    pdf.setFillColor(MUTED)
    pdf.setFont(FONT_REGULAR, 7.0)
    pdf.drawString(main_left, 25, "Portfolio verificable | proyectos con repositorio publico")
    draw_link(pdf, "jmdcore.com", "https://jmdcore.com", page_width - 100, 25, size=7.0)

    pdf.showPage()
    pdf.save()
    shutil.copyfile(OUTPUT_PATH, PUBLIC_PATH)
    print(f"Generated {OUTPUT_PATH}")
    print(f"Mirrored  {PUBLIC_PATH}")


if __name__ == "__main__":
    generate()
