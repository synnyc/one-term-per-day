from __future__ import annotations

import json
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


WIDTH = 1600
PAGE_MARGIN = 96
CONTENT_WIDTH = WIDTH - PAGE_MARGIN * 2
WORK_HEIGHT = 12000
BOTTOM_PADDING = 120
SCRIPT_DIR = Path(__file__).resolve().parent

FONT_REGULAR = r"C:\Windows\Fonts\msyh.ttc"
FONT_BOLD = r"C:\Windows\Fonts\msyhbd.ttc"

BG = "#061424"
SURFACE = "#0B1B2E"
SURFACE_2 = "#0F243B"
SURFACE_3 = "#102B47"
LINE = "#17344F"
TEXT = "#F7FBFF"
TEXT_SOFT = "#9DB5CC"
TEXT_DIM = "#7390A8"
BLUE = "#234A74"
BLUE_2 = "#2D5E91"
WHITE_SOFT = "#DCE9F6"
SHADOW = "#020A12"

LAYER_MODE = "full"
TEXT_ONLY_MAIN = TEXT
TEXT_ONLY_SOFT = WHITE_SOFT
TEXT_ONLY_ACCENT = TEXT

EMPHASIS_PHRASES = sorted(
    [
        "可交互的知识关系图",
        "总览、聚焦和继续补充",
        "总览整张图",
        "一跳与二跳关系",
        "一跳和二跳关系",
        "已研究主题与未研究主题",
        "显式关系与推断关系",
        "科研与技术应用价值",
        "关系团簇与桥接位置",
        "已研究标记与客观权重",
        "总览整张图",
        "局部关系",
        "后续扩展方向",
        "提示词模板",
        "Prompt",
        "邻接关系",
        "跨主题连接",
        "研究覆盖",
        "继续补充",
        "找空白",
        "读结构",
        "再聚焦",
        "先总览",
        "同一个界面",
        "关系图",
        "NebulaGraph",
    ],
    key=len,
    reverse=True,
)


def load_font(path: str, size: int):
    try:
        return ImageFont.truetype(path, size=size)
    except Exception:
        return ImageFont.load_default()


TITLE = load_font(FONT_BOLD, 78)
HERO_TITLE = load_font(FONT_BOLD, 60)
SUBTITLE = load_font(FONT_REGULAR, 28)
KICKER = load_font(FONT_BOLD, 22)
BRIEF = load_font(FONT_BOLD, 24)
SECTION_NO = load_font(FONT_BOLD, 22)
SECTION_TITLE = load_font(FONT_BOLD, 42)
SECTION_INTRO = load_font(FONT_REGULAR, 22)
CARD_TITLE = load_font(FONT_BOLD, 28)
BODY = load_font(FONT_REGULAR, 24)
BODY_BOLD = load_font(FONT_BOLD, 24)
BODY_SMALL = load_font(FONT_REGULAR, 20)
BODY_SMALL_BOLD = load_font(FONT_BOLD, 20)
STAT_VALUE = load_font(FONT_BOLD, 42)
STAT_LABEL = load_font(FONT_REGULAR, 18)
FOOTER = load_font(FONT_REGULAR, 18)


def text_size(draw: ImageDraw.ImageDraw, text: str, font) -> tuple[int, int]:
    bbox = draw.textbbox((0, 0), text, font=font)
    return bbox[2] - bbox[0], bbox[3] - bbox[1]


def line_height(draw: ImageDraw.ImageDraw, font) -> int:
    return text_size(draw, "Ag测试", font)[1]


def draw_card(
    draw: ImageDraw.ImageDraw,
    box: tuple[int, int, int, int],
    fill: str,
    outline: str = LINE,
    radius: int = 28,
    shadow: bool = True,
    style: str = "panel",
) -> None:
    if LAYER_MODE == "text":
        return
    x1, y1, x2, y2 = box
    if LAYER_MODE == "bg":
        if style == "accent":
            draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=2)
        return
    if shadow:
        draw.rounded_rectangle((x1, y1 + 8, x2, y2 + 8), radius=radius, outline=SHADOW, width=1)
    draw.rounded_rectangle(box, radius=radius, outline=outline, width=2)


def draw_background(draw: ImageDraw.ImageDraw) -> None:
    return


def draw_kicker(draw: ImageDraw.ImageDraw, x: int, y: int, text: str) -> int:
    if LAYER_MODE == "text":
        draw.text((x, y), text, font=KICKER, fill=TEXT_ONLY_ACCENT)
        return y + line_height(draw, KICKER)
    if LAYER_MODE == "bg":
        tw = int(draw.textlength(text, font=KICKER))
        draw.rounded_rectangle((x, y, x + tw + 34, y + 42), radius=21, fill=BLUE)
        return y + 42
    tw = int(draw.textlength(text, font=KICKER))
    draw.rounded_rectangle((x, y, x + tw + 34, y + 42), radius=21, outline=BLUE, width=2)
    draw.text((x + 17, y + 9), text, font=KICKER, fill=TEXT)
    return y + 42


def draw_stat(draw: ImageDraw.ImageDraw, x: int, y: int, value: str, label: str, w: int) -> None:
    if LAYER_MODE == "text":
        draw.text((x, y), value, font=STAT_VALUE, fill=TEXT_ONLY_MAIN)
        draw.text((x, y + 56), label, font=STAT_LABEL, fill=TEXT_ONLY_SOFT)
        return
    if LAYER_MODE == "bg":
        draw_card(draw, (x, y, x + w, y + 118), fill=SURFACE_2, radius=24, shadow=False, style="accent")
        return
    draw_card(draw, (x, y, x + w, y + 118), fill=SURFACE_2, radius=24, shadow=False, style="accent")
    draw.text((x + 22, y + 18), value, font=STAT_VALUE, fill=TEXT)
    draw.text((x + 22, y + 74), label, font=STAT_LABEL, fill=TEXT_SOFT)


def choose_fill(main: bool = False, accent: bool = False) -> str:
    if LAYER_MODE == "bg":
        return (0, 0, 0, 0)
    if LAYER_MODE == "text":
        if accent:
            return TEXT_ONLY_ACCENT
        return TEXT_ONLY_MAIN if main else TEXT_ONLY_SOFT
    if accent:
        return WHITE_SOFT
    return TEXT if main else TEXT_SOFT


def split_text_styles(text: str) -> list[tuple[str, bool]]:
    result: list[tuple[str, bool]] = []
    i = 0
    while i < len(text):
        matched = None
        for phrase in EMPHASIS_PHRASES:
            if text.startswith(phrase, i):
                matched = phrase
                break
        if matched:
            result.append((matched, True))
            i += len(matched)
        else:
            result.append((text[i], False))
            i += 1
    return result


def wrap_rich_text(draw: ImageDraw.ImageDraw, text: str, font_normal, font_bold, max_width: int) -> list[list[tuple[str, bool]]]:
    paragraphs = text.split("\n")
    wrapped: list[list[tuple[str, bool]]] = []
    for paragraph in paragraphs:
        if not paragraph:
            wrapped.append([])
            continue
        chars = split_text_styles(paragraph)
        line: list[tuple[str, bool]] = []
        width = 0.0
        for chunk, is_bold in chars:
            font = font_bold if is_bold else font_normal
            chunk_width = draw.textlength(chunk, font=font)
            if line and width + chunk_width > max_width:
                wrapped.append(line)
                line = []
                width = 0.0
            line.append((chunk, is_bold))
            width += chunk_width
        if line:
            wrapped.append(line)
    return wrapped or [[]]


def draw_rich_text_block(
    draw: ImageDraw.ImageDraw,
    x: int,
    y: int,
    text: str,
    font_normal,
    font_bold,
    fill_normal: str,
    fill_bold: str,
    max_width: int,
    line_gap: int = 8,
) -> int:
    lines = wrap_rich_text(draw, text, font_normal, font_bold, max_width)
    step = max(line_height(draw, font_normal), line_height(draw, font_bold))
    for line in lines:
        cursor_x = x
        if not line:
            y += step + line_gap
            continue
        for chunk, is_bold in line:
            font = font_bold if is_bold else font_normal
            fill = fill_bold if is_bold else fill_normal
            draw.text((cursor_x, y), chunk, font=font, fill=fill)
            cursor_x += draw.textlength(chunk, font=font)
        y += step + line_gap
    return y - line_gap


def measure_rich_text(draw: ImageDraw.ImageDraw, text: str, font_normal, font_bold, max_width: int, line_gap: int = 8) -> int:
    lines = wrap_rich_text(draw, text, font_normal, font_bold, max_width)
    step = max(line_height(draw, font_normal), line_height(draw, font_bold))
    return len(lines) * step + max(0, len(lines) - 1) * line_gap


def draw_section_header(draw: ImageDraw.ImageDraw, y: int, section_id: str, title: str, intro: str) -> int:
    if LAYER_MODE == "text":
        draw.text((PAGE_MARGIN, y + 10), section_id, font=SECTION_NO, fill=TEXT_ONLY_ACCENT)
        draw.text((PAGE_MARGIN + 56, y), title, font=SECTION_TITLE, fill=TEXT_ONLY_MAIN)
        return draw_rich_text_block(
            draw,
            PAGE_MARGIN + 56,
            y + 58,
            intro,
            SECTION_INTRO,
            load_font(FONT_BOLD, 22),
            TEXT_ONLY_SOFT,
            TEXT_ONLY_MAIN,
            CONTENT_WIDTH - 56,
            line_gap=6,
        )
    if LAYER_MODE == "bg":
        draw.rounded_rectangle((PAGE_MARGIN, y + 8, PAGE_MARGIN + 68, y + 54), radius=18, fill=BLUE)
        return y + 64 + measure_rich_text(draw, intro, SECTION_INTRO, load_font(FONT_BOLD, 22), CONTENT_WIDTH - 90, line_gap=6)
    draw.rounded_rectangle((PAGE_MARGIN, y + 8, PAGE_MARGIN + 68, y + 54), radius=18, outline=BLUE, width=2)
    draw.text((PAGE_MARGIN + 18, y + 18), section_id, font=SECTION_NO, fill=TEXT)
    draw.text((PAGE_MARGIN + 90, y + 6), title, font=SECTION_TITLE, fill=TEXT)
    return draw_rich_text_block(
        draw,
        PAGE_MARGIN + 90,
        y + 64,
        intro,
        SECTION_INTRO,
        load_font(FONT_BOLD, 22),
        TEXT_SOFT,
        TEXT,
        CONTENT_WIDTH - 90,
        line_gap=6,
    )


def render_hero(draw: ImageDraw.ImageDraw, hero: dict, y: int) -> int:
    title_h = measure_rich_text(draw, hero["headline"], HERO_TITLE, load_font(FONT_BOLD, 60), 820, line_gap=10)
    summary_h = measure_rich_text(draw, hero["summary"], SUBTITLE, load_font(FONT_BOLD, 28), 820, line_gap=8)
    left_h = 34 + 42 + 26 + title_h + 20 + summary_h + 28 + 118 + 34
    strip_h = 52
    for item in hero["strips"]:
        strip_h += measure_rich_text(draw, item, BODY_SMALL, BODY_SMALL_BOLD, 250, line_gap=6) + 48 + 14
    box_h = max(left_h, strip_h + 20)
    box = (PAGE_MARGIN, y, WIDTH - PAGE_MARGIN, y + box_h)
    draw_card(draw, box, fill=SURFACE, radius=40, style="panel")
    left_x = box[0] + 34
    top_y = box[1] + 34
    draw_kicker(draw, left_x, top_y, hero["kicker"])
    current_y = top_y + 68
    current_y = draw_rich_text_block(draw, left_x, current_y, hero["headline"], HERO_TITLE, load_font(FONT_BOLD, 60), choose_fill(main=True), choose_fill(main=True), 820, line_gap=10)
    current_y += 20
    current_y = draw_rich_text_block(draw, left_x, current_y, hero["summary"], SUBTITLE, load_font(FONT_BOLD, 28), choose_fill(), choose_fill(main=True), 820, line_gap=8)

    stat_y = current_y + 28
    stat_w = 185
    for idx, stat in enumerate(hero["stats"]):
        draw_stat(draw, left_x + idx * (stat_w + 18), stat_y, stat["value"], stat["label"], stat_w)

    strip_x = box[0] + 936
    strip_y = box[1] + 52
    for item in hero["strips"]:
        card_h = measure_rich_text(draw, item, BODY_SMALL, BODY_SMALL_BOLD, 250, line_gap=6) + 34
        if LAYER_MODE == "text":
            draw_rich_text_block(draw, strip_x, strip_y, item, BODY_SMALL, BODY_SMALL_BOLD, TEXT_ONLY_SOFT, TEXT_ONLY_MAIN, 250, line_gap=6)
        elif LAYER_MODE == "bg":
            draw_card(draw, (strip_x, strip_y, box[2] - 34, strip_y + card_h), fill=SURFACE_2, radius=22, shadow=False, style="accent")
        else:
            draw_card(draw, (strip_x, strip_y, box[2] - 34, strip_y + card_h), fill=SURFACE_2, radius=22, shadow=False, style="accent")
            draw_rich_text_block(draw, strip_x + 18, strip_y + 16, item, BODY_SMALL, BODY_SMALL_BOLD, WHITE_SOFT, TEXT, 250, line_gap=6)
        strip_y += card_h + 14
    return box[3] + 42


def render_system_map(draw: ImageDraw.ImageDraw, section: dict, y: int) -> int:
    y = draw_section_header(draw, y, section["id"], section["title"], section["intro"]) + 28
    col_gap = 26
    left_w = 318
    center_w = 418
    right_w = 318
    total_flow_w = left_w + center_w + right_w + col_gap * 2
    left_x = PAGE_MARGIN + max(0, (CONTENT_WIDTH - total_flow_w) // 2)
    center_x = left_x + left_w + col_gap
    right_x = center_x + center_w + col_gap
    top_y = y + 34

    def measure_column_height(w: int, intro: str, items: list[str]) -> int:
        total = 18 + line_height(draw, CARD_TITLE) + 18
        total += measure_rich_text(draw, intro, BODY_SMALL, BODY_SMALL_BOLD, w - 44, line_gap=6) + 18
        for item in items:
            total += measure_rich_text(draw, item, BODY_SMALL, BODY_SMALL_BOLD, w - 68, line_gap=6) + 26 + 14
        return total + 18

    left_h = measure_column_height(left_w, section["left_intro"], section["left_items"])
    right_h = measure_column_height(right_w, section["right_intro"], section["right_items"])
    center_body_h = measure_rich_text(draw, section["center_body"], BODY, BODY_BOLD, center_w - 56, line_gap=8)
    center_h = 18 + 46 + 28 + center_body_h + 18
    for item in section["center_steps"]:
        center_h += measure_rich_text(draw, item, BODY_SMALL, BODY_SMALL_BOLD, center_w - 102, line_gap=6) + 26 + 14
    center_h += 18
    panel_h = max(left_h, right_h, center_h)
    footer_h = measure_rich_text(draw, section["footer"], BODY, BODY_BOLD, CONTENT_WIDTH - 56, line_gap=8) + 44
    box_h = 34 + panel_h + 28 + footer_h + 34
    box = (PAGE_MARGIN, y, WIDTH - PAGE_MARGIN, y + box_h)
    draw_card(draw, box, fill=SURFACE, radius=36, style="panel")

    def draw_column(x: int, w: int, h: int, title: str, intro: str, items: list[str], fill: str) -> None:
        draw_card(draw, (x, top_y, x + w, top_y + h), fill=fill, radius=28, shadow=False, style="panel")
        draw.text((x + 22, top_y + 18), title, font=CARD_TITLE, fill=choose_fill(main=True))
        next_y = draw_rich_text_block(draw, x + 22, top_y + 58, intro, BODY_SMALL, BODY_SMALL_BOLD, choose_fill(), choose_fill(main=True), w - 44, line_gap=6) + 18
        for item in items:
            item_h = measure_rich_text(draw, item, BODY_SMALL, BODY_SMALL_BOLD, w - 68, line_gap=6) + 26
            if LAYER_MODE == "text":
                next_y = draw_rich_text_block(draw, x + 18, next_y + 6, f"• {item}", BODY_SMALL, BODY_SMALL_BOLD, TEXT_ONLY_SOFT, TEXT_ONLY_MAIN, w - 36, line_gap=6) + 8
            elif LAYER_MODE == "bg":
                next_y += item_h + 14
            else:
                draw.rounded_rectangle((x + 18, next_y, x + w - 18, next_y + item_h), radius=18, outline=LINE, width=2)
                draw_rich_text_block(draw, x + 52, next_y + 10, item, BODY_SMALL, BODY_SMALL_BOLD, WHITE_SOFT, TEXT, w - 84, line_gap=6)
                next_y += item_h + 14

    draw_column(left_x, left_w, left_h, section["left_title"], section["left_intro"], section["left_items"], SURFACE_2)
    draw_column(right_x, right_w, right_h, section["right_title"], section["right_intro"], section["right_items"], SURFACE_2)

    center_box = (center_x, top_y - 12, center_x + center_w, top_y + panel_h + 12)
    draw_card(draw, center_box, fill=SURFACE_3, radius=32, shadow=False, style="panel")
    if LAYER_MODE == "bg":
        draw.rounded_rectangle((center_x + 26, top_y + 18, center_x + center_w - 26, top_y + 64), radius=22, fill=BLUE)
    elif LAYER_MODE == "full":
        draw.rounded_rectangle((center_x + 26, top_y + 18, center_x + center_w - 26, top_y + 64), radius=22, outline=BLUE, width=2)
    cw, _ = text_size(draw, section["center_title"], KICKER)
    draw.text((center_x + (center_w - cw) / 2, top_y + 28), section["center_title"], font=KICKER, fill=TEXT_ONLY_ACCENT if LAYER_MODE == "text" else TEXT)
    cy = draw_rich_text_block(draw, center_x + 28, top_y + 92, section["center_body"], BODY, BODY_BOLD, choose_fill(main=True), choose_fill(main=True), center_w - 56, line_gap=8) + 18
    for idx, item in enumerate(section["center_steps"]):
        step_h = measure_rich_text(draw, item, BODY_SMALL, BODY_SMALL_BOLD, center_w - 102, line_gap=6) + 26
        if LAYER_MODE == "text":
            draw.text((center_x + 18, cy + 8), f"{idx + 1}.", font=BODY_BOLD, fill=TEXT_ONLY_ACCENT)
            draw_rich_text_block(draw, center_x + 54, cy + 8, item, BODY_SMALL, BODY_SMALL_BOLD, TEXT_ONLY_SOFT, TEXT_ONLY_MAIN, center_w - 72, line_gap=6)
        elif LAYER_MODE == "bg":
            draw.rounded_rectangle((center_x + 18, cy + 10, center_x + 54, cy + 44), radius=16, fill=BLUE_2)
        else:
            draw.rounded_rectangle((center_x + 24, cy, center_x + center_w - 24, cy + step_h), radius=18, outline=LINE, width=2)
            draw.rounded_rectangle((center_x + 18, cy + 10, center_x + 54, cy + 44), radius=16, outline=BLUE_2, width=2)
            draw.text((center_x + 31, cy + 15), str(idx + 1), font=BODY_BOLD, fill=TEXT)
            draw_rich_text_block(draw, center_x + 68, cy + 10, item, BODY_SMALL, BODY_SMALL_BOLD, WHITE_SOFT, TEXT, center_w - 102, line_gap=6)
        cy += step_h + 14

    if LAYER_MODE == "full":
        left_mid_y = int(top_y + left_h / 2)
        right_mid_y = int(top_y + right_h / 2)
        center_left_y = left_mid_y
        center_right_y = right_mid_y

        left_start = (left_x + left_w + 8, left_mid_y)
        left_end = (center_x - 18, center_left_y)
        right_start = (center_x + center_w + 18, center_right_y)
        right_end = (right_x - 18, right_mid_y)

        draw.line((*left_start, *left_end), fill=BLUE_2, width=4)
        draw.line((*right_start, *right_end), fill=BLUE_2, width=4)

        for dot_x, dot_y in [left_start, left_end, right_start, right_end]:
            draw.ellipse((dot_x - 4, dot_y - 4, dot_x + 4, dot_y + 4), fill=BLUE_2)

        draw.polygon(
            [
                (left_end[0], left_end[1]),
                (left_end[0] - 14, left_end[1] - 8),
                (left_end[0] - 14, left_end[1] + 8),
            ],
            fill=BLUE_2,
        )
        draw.polygon(
            [
                (right_end[0], right_end[1]),
                (right_end[0] - 14, right_end[1] - 8),
                (right_end[0] - 14, right_end[1] + 8),
            ],
            fill=BLUE_2,
        )

    footer_y = top_y + panel_h + 28
    draw_card(draw, (box[0] + 24, footer_y, box[2] - 24, footer_y + footer_h), fill=SURFACE_2, radius=26, shadow=False, style="panel")
    draw_rich_text_block(draw, box[0] + 52, footer_y + 22, section["footer"], BODY, BODY_BOLD, choose_fill(main=True), choose_fill(main=True), CONTENT_WIDTH - 112, line_gap=8)
    return box[3] + 34


def find_step_image(input_path: Path, index: int) -> Path | None:
    candidates: list[Path] = []
    for ext in (".png", ".jpg", ".jpeg", ".webp"):
        candidates.append(input_path.parent / "配图" / f"p{index}{ext}")
        candidates.append(input_path.parent / "配图" / f"P{index}{ext}")
        candidates.append(input_path.parent / f"{input_path.stem}_step_{index:02d}{ext}")
        candidates.append(input_path.parent / f"{input_path.stem}_step_{index}{ext}")
        candidates.append(input_path.parent / f"{input_path.stem}_step_{index:02d}_1{ext}")
    for candidate in candidates:
        if candidate.exists():
            return candidate
    return None


def draw_image_placeholder(draw: ImageDraw.ImageDraw, box: tuple[int, int, int, int], label: str, path_text: str) -> None:
    x1, y1, x2, y2 = box
    if LAYER_MODE in {"full", "bg"}:
        draw.rounded_rectangle(box, radius=20, outline=BLUE_2, width=2)
    if LAYER_MODE != "bg":
        draw.text((x1 + 18, y1 + 18), label, font=BODY_BOLD, fill=TEXT_ONLY_ACCENT if LAYER_MODE == "text" else WHITE_SOFT)
        draw_rich_text_block(draw, x1 + 18, y1 + 58, path_text, BODY_SMALL, BODY_SMALL_BOLD, choose_fill(), choose_fill(main=True), x2 - x1 - 36, line_gap=6)


def paste_image_cover(canvas: Image.Image, img_path: Path, box: tuple[int, int, int, int]) -> None:
    image = Image.open(img_path).convert("RGBA")
    x1, y1, x2, y2 = box
    target_w = x2 - x1
    target_h = y2 - y1
    scale = max(target_w / image.width, target_h / image.height)
    new_size = (max(1, int(round(image.width * scale))), max(1, int(round(image.height * scale))))
    image = image.resize(new_size, Image.Resampling.LANCZOS)
    crop_x = max(0, (new_size[0] - target_w) // 2)
    crop_y = max(0, (new_size[1] - target_h) // 2)
    image = image.crop((crop_x, crop_y, crop_x + target_w, crop_y + target_h))
    canvas.alpha_composite(image, (x1, y1))


def render_steps(draw: ImageDraw.ImageDraw, canvas: Image.Image, input_path: Path, section: dict, y: int) -> int:
    y = draw_section_header(draw, y, section["id"], section["title"], section["intro"]) + 28
    outer_gap = 24
    inner_gap = 24
    cols = 2
    card_w = (CONTENT_WIDTH - outer_gap * 2 - inner_gap) // cols
    image_h = 280
    text_w = card_w - 40
    measured: list[tuple[int, int]] = []
    card_h = 0

    for step in section["steps"]:
        title_h = measure_rich_text(draw, step["title"], CARD_TITLE, CARD_TITLE, text_w, line_gap=4)
        body_h = measure_rich_text(draw, step["body"], BODY_SMALL, BODY_SMALL_BOLD, text_w, line_gap=6)
        measured.append((title_h, body_h))
        card_h = max(card_h, 26 + 34 + 16 + image_h + 18 + title_h + 12 + body_h + 24)

    rows = (len(section["steps"]) + cols - 1) // cols
    box_h = outer_gap * 2 + rows * card_h + (rows - 1) * inner_gap
    outer_box = (PAGE_MARGIN, y, WIDTH - PAGE_MARGIN, y + box_h)
    draw_card(draw, outer_box, fill=SURFACE, radius=34, style="panel")

    for idx, step in enumerate(section["steps"], start=1):
        row = (idx - 1) // cols
        col = (idx - 1) % cols
        card_x = PAGE_MARGIN + outer_gap + col * (card_w + inner_gap)
        card_y = y + outer_gap + row * (card_h + inner_gap)
        card_box = (card_x, card_y, card_x + card_w, card_y + card_h)
        draw_card(draw, card_box, fill=SURFACE_2 if idx % 2 == 1 else SURFACE_3, radius=28, style="panel")

        badge_box = (card_x + 18, card_y + 18, card_x + 66, card_y + 52)
        if LAYER_MODE == "bg":
            draw.rounded_rectangle(badge_box, radius=16, fill=BLUE)
        elif LAYER_MODE == "full":
            draw.rounded_rectangle(badge_box, radius=16, outline=BLUE, width=2)
            nw, nh = text_size(draw, str(idx), BODY_BOLD)
            draw.text((badge_box[0] + (48 - nw) / 2, badge_box[1] + (34 - nh) / 2 - 1), str(idx), font=BODY_BOLD, fill=TEXT)
        else:
            draw.text((card_x + 18, card_y + 18), f"{idx}.", font=BODY_BOLD, fill=TEXT_ONLY_ACCENT)

        image_box = (card_x + 20, card_y + 68, card_x + card_w - 20, card_y + 68 + image_h)
        image_path = find_step_image(input_path, idx)
        if image_path and LAYER_MODE == "full":
            draw.rounded_rectangle(image_box, radius=18, outline=LINE, width=2)
            paste_image_cover(canvas, image_path, image_box)
        else:
            draw_image_placeholder(
                draw,
                image_box,
                f"步骤配图 {idx}",
                str((input_path.parent / "配图" / f"p{idx}.png").relative_to(input_path.parent)),
            )

        title_bottom = draw_rich_text_block(
            draw,
            card_x + 20,
            image_box[3] + 18,
            step["title"],
            CARD_TITLE,
            CARD_TITLE,
            choose_fill(main=True),
            choose_fill(main=True),
            text_w,
            line_gap=4,
        )
        draw_rich_text_block(
            draw,
            card_x + 20,
            title_bottom + 12,
            step["body"],
            BODY_SMALL,
            BODY_SMALL_BOLD,
            choose_fill(),
            choose_fill(main=True),
            text_w,
            line_gap=6,
        )

    return outer_box[3] + 28


def render_signals(draw: ImageDraw.ImageDraw, section: dict, y: int) -> int:
    y = draw_section_header(draw, y, section["id"], section["title"], section["intro"]) + 28
    box = (PAGE_MARGIN, y, WIDTH - PAGE_MARGIN, y + 620)
    draw_card(draw, box, fill=SURFACE, radius=34, style="panel")
    cx = WIDTH // 2
    cy = y + 300
    center = (cx - 180, cy - 92, cx + 180, cy + 92)
    draw_card(draw, center, fill=SURFACE_3, radius=30, shadow=False, style="panel")
    draw_rich_text_block(draw, center[0] + 26, center[1] + 24, section["center_title"], CARD_TITLE, CARD_TITLE, choose_fill(main=True), choose_fill(main=True), 308, line_gap=4)
    draw_rich_text_block(draw, center[0] + 26, center[1] + 84, section["center_body"], BODY_SMALL, BODY_SMALL_BOLD, choose_fill(), choose_fill(main=True), 308, line_gap=6)
    positions = [
        (PAGE_MARGIN + 34, y + 70),
        (WIDTH - PAGE_MARGIN - 410, y + 70),
        (PAGE_MARGIN + 34, y + 380),
        (WIDTH - PAGE_MARGIN - 410, y + 380),
    ]
    for (sx, sy), signal in zip(positions, section["signals"]):
        draw_card(draw, (sx, sy, sx + 376, sy + 176), fill=SURFACE_2, radius=26, shadow=False, style="panel")
        draw.text((sx + 20, sy + 18), signal["title"], font=BODY_BOLD, fill=choose_fill(main=True))
        draw_rich_text_block(draw, sx + 20, sy + 58, signal["body"], BODY_SMALL, BODY_SMALL_BOLD, choose_fill(), choose_fill(main=True), 336, line_gap=6)
    if LAYER_MODE == "full":
        draw.line((center[0], cy, PAGE_MARGIN + 410, y + 158), fill=BLUE_2, width=3)
        draw.line((center[2], cy, WIDTH - PAGE_MARGIN - 410, y + 158), fill=BLUE_2, width=3)
        draw.line((center[0], cy, PAGE_MARGIN + 410, y + 468), fill=BLUE_2, width=3)
        draw.line((center[2], cy, WIDTH - PAGE_MARGIN - 410, y + 468), fill=BLUE_2, width=3)
    return box[3] + 34


def resolve_input() -> Path:
    args = [arg for arg in sys.argv[1:] if arg not in {"--text-only", "--text-layer", "--bg-layer"}]
    if args:
        candidate = Path(args[0]).expanduser()
        if not candidate.is_absolute():
            candidate = (Path.cwd() / candidate).resolve()
        return candidate
    return SCRIPT_DIR / "nebula_graph_features.json"


def main() -> None:
    global LAYER_MODE
    if "--bg-layer" in sys.argv[1:]:
        LAYER_MODE = "bg"
    elif "--text-layer" in sys.argv[1:] or "--text-only" in sys.argv[1:]:
        LAYER_MODE = "text"
    else:
        LAYER_MODE = "full"
    input_path = resolve_input()
    data = json.loads(input_path.read_text(encoding="utf-8-sig"))
    image = Image.new("RGBA", (WIDTH, WORK_HEIGHT), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)
    draw_background(draw)

    y = 24
    meta = data["meta"]
    if meta.get("brief"):
        if LAYER_MODE != "bg":
            draw.text((PAGE_MARGIN, y), meta["brief"], font=BRIEF, fill=TEXT_ONLY_ACCENT if LAYER_MODE == "text" else "#7FB0E1")
        brief_w = int(draw.textlength(meta["brief"], font=BRIEF))
        if LAYER_MODE == "full":
            draw.rounded_rectangle((PAGE_MARGIN, y + 38, PAGE_MARGIN + brief_w + 4, y + 46), radius=4, outline=BLUE, width=2)
        elif LAYER_MODE == "bg":
            draw.rounded_rectangle((PAGE_MARGIN, y + 38, PAGE_MARGIN + brief_w + 4, y + 46), radius=4, fill=BLUE)
        y += 58
    if LAYER_MODE != "bg":
        draw.text((PAGE_MARGIN, y), meta["title"], font=TITLE, fill=choose_fill(main=True))
    y += line_height(draw, TITLE) + 12
    if LAYER_MODE != "bg":
        y = draw_rich_text_block(draw, PAGE_MARGIN, y, meta["subtitle"], SUBTITLE, load_font(FONT_BOLD, 28), choose_fill(), choose_fill(main=True), CONTENT_WIDTH, line_gap=6)
        draw.text((WIDTH - PAGE_MARGIN - int(draw.textlength(meta["date"], font=KICKER)), 70), meta["date"], font=KICKER, fill=TEXT_ONLY_SOFT if LAYER_MODE == "text" else TEXT_DIM)
    else:
        y += measure_rich_text(draw, meta["subtitle"], SUBTITLE, load_font(FONT_BOLD, 28), CONTENT_WIDTH, line_gap=6)
    y += 28

    y = render_hero(draw, data["hero"], y)
    for section in data["sections"]:
        if section["type"] == "system_map":
            y = render_system_map(draw, section, y)
        elif section["type"] == "steps":
            y = render_steps(draw, image, input_path, section, y)
        elif section["type"] == "signals":
            y = render_signals(draw, section, y)

    footer = data.get("footer")
    if footer:
        footer_h = measure_rich_text(draw, footer, FOOTER, load_font(FONT_BOLD, 18), CONTENT_WIDTH - 48, line_gap=6) + 40
        draw_card(draw, (PAGE_MARGIN, y, WIDTH - PAGE_MARGIN, y + footer_h), fill=SURFACE, radius=24, style="panel")
        draw_rich_text_block(draw, PAGE_MARGIN + 24, y + 18, footer, FOOTER, load_font(FONT_BOLD, 18), choose_fill(), choose_fill(main=True), CONTENT_WIDTH - 48, line_gap=6)
        y += footer_h + BOTTOM_PADDING

    suffix = ""
    if LAYER_MODE == "text":
        suffix = "_text_layer"
    elif LAYER_MODE == "bg":
        suffix = "_bg_layer"
    output = input_path.with_name(f"{input_path.stem}{suffix}.png")
    image.crop((0, 0, WIDTH, y)).save(output)
    print(output)


if __name__ == "__main__":
    main()
