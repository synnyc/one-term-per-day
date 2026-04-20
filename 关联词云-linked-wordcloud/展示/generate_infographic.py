import json
import math
import sys
from pathlib import Path
import tkinter as tk
from tkinter import filedialog

from PIL import Image, ImageDraw, ImageFont


WIDTH = 1600
PAGE_MARGIN = 92
CONTENT_WIDTH = WIDTH - PAGE_MARGIN * 2
MIN_HEIGHT = 2600
CANVAS_SLACK = 320
BOTTOM_SAFE_PADDING = 140
SCRIPT_DIR = Path(__file__).resolve().parent

FONT_REGULAR = r"C:\Windows\Fonts\msyh.ttc"
FONT_BOLD = r"C:\Windows\Fonts\msyhbd.ttc"

BG = "#061424"
TEXT = "#F7FBFF"
TEXT_SOFT = "#AFC4D9"
PRIMARY = "#173B63"
PRIMARY_SOFT = "#0B1C2E"
ACCENT = "#244E7B"
ACCENT_SOFT = "#10253B"
SURFACE = "#0A1A2B"
SURFACE_ALT = "#0E2236"
LINE = "#18344E"
SHADOW = "#04101B"


def load_font(path: str, size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    try:
        return ImageFont.truetype(path, size=size)
    except Exception:
        return ImageFont.load_default()


TITLE_FONT = load_font(FONT_BOLD, 76)
ISSUE_FONT = load_font(FONT_BOLD, 28)
HEADLINE_FONT = load_font(FONT_BOLD, 74)
HERO_SUBTITLE_FONT = load_font(FONT_BOLD, 28)
H2_FONT = load_font(FONT_BOLD, 38)
H3_FONT = load_font(FONT_BOLD, 28)
PIPELINE_TITLE_FONT = load_font(FONT_BOLD, 22)
BODY_FONT = load_font(FONT_REGULAR, 24)
BODY_SMALL = load_font(FONT_REGULAR, 20)
BODY_BOLD = load_font(FONT_BOLD, 24)
BODY_BOLD_SMALL = load_font(FONT_BOLD, 20)
CHIP_FONT = load_font(FONT_BOLD, 18)
STEP_NO_FONT = load_font(FONT_BOLD, 28)
EYEBROW_FONT = load_font(FONT_BOLD, 22)
FOOTER_FONT = load_font(FONT_REGULAR, 18)


def choose_json_file() -> Path | None:
    root = tk.Tk()
    root.withdraw()
    try:
        root.attributes("-topmost", True)
    except Exception:
        pass
    root.update()
    selected = filedialog.askopenfilename(
        title="选择用于生成图示的 JSON 文件",
        initialdir=str(SCRIPT_DIR),
        filetypes=[("JSON files", "*.json"), ("All files", "*.*")],
    )
    root.destroy()
    return Path(selected) if selected else None


def resolve_input_path() -> Path:
    if len(sys.argv) > 1:
        candidate = Path(sys.argv[1]).expanduser()
        if not candidate.is_absolute():
            candidate = (Path.cwd() / candidate).resolve()
        return candidate
    selected = choose_json_file()
    if selected is None:
        raise SystemExit("未选择 JSON 文件，已取消生成。")
    return selected


def text_size(draw: ImageDraw.ImageDraw, text: str, font) -> tuple[int, int]:
    bbox = draw.textbbox((0, 0), text, font=font)
    return bbox[2] - bbox[0], bbox[3] - bbox[1]


def line_height(draw: ImageDraw.ImageDraw, font) -> int:
    return text_size(draw, "Ag测试", font)[1]


def wrap_text(draw: ImageDraw.ImageDraw, text: str, font, max_width: int) -> list[str]:
    lines: list[str] = []
    for paragraph in text.split("\n"):
        if not paragraph:
            lines.append("")
            continue
        current = ""
        for ch in paragraph:
            trial = current + ch
            if not current or draw.textlength(trial, font=font) <= max_width:
                current = trial
            else:
                lines.append(current)
                current = ch
        if current:
            lines.append(current)
    return lines or [""]


def measure_text(draw: ImageDraw.ImageDraw, text: str, font, max_width: int, line_gap: int = 8) -> int:
    lines = wrap_text(draw, text, font, max_width)
    return len(lines) * line_height(draw, font) + max(0, len(lines) - 1) * line_gap


def draw_text_block(draw: ImageDraw.ImageDraw, x: int, y: int, text: str, font, fill: str, max_width: int, line_gap: int = 8) -> int:
    lines = wrap_text(draw, text, font, max_width)
    h = line_height(draw, font)
    for line in lines:
        draw.text((x, y), line, font=font, fill=fill)
        y += h + line_gap
    return y - (line_gap if lines else 0)


def draw_card(draw: ImageDraw.ImageDraw, box: tuple[int, int, int, int], fill: str, outline: str = LINE, radius: int = 28, width: int = 2, shadow: bool = True) -> None:
    x1, y1, x2, y2 = box
    if shadow:
        draw.rounded_rectangle((x1, y1 + 8, x2, y2 + 8), radius=radius, fill=SHADOW)
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def draw_chip(draw: ImageDraw.ImageDraw, x: int, y: int, text: str, fill: str, text_fill: str = TEXT) -> int:
    tw, th = text_size(draw, text, CHIP_FONT)
    width = tw + 28
    height = th + 16
    draw.rounded_rectangle((x, y, x + width, y + height), radius=18, fill=fill)
    draw.text((x + 14, y + 8), text, font=CHIP_FONT, fill=text_fill)
    return width


def draw_section_header(draw: ImageDraw.ImageDraw, x: int, y: int, title: str, subtitle: str | None = None) -> int:
    draw.rounded_rectangle((x, y, x + 18, y + 58), radius=9, fill=PRIMARY)
    draw.text((x + 34, y + 2), title, font=H2_FONT, fill=TEXT)
    bottom = y + line_height(draw, H2_FONT)
    if subtitle:
        bottom = draw_text_block(draw, x + 34, bottom + 18, subtitle, BODY_SMALL, TEXT_SOFT, CONTENT_WIDTH - 34, line_gap=6)
    return bottom


def draw_bullets(draw: ImageDraw.ImageDraw, x: int, y: int, items: list[str], max_width: int, bullet_fill: str, text_fill: str = TEXT) -> int:
    for item in items:
        draw.ellipse((x, y + 8, x + 12, y + 20), fill=bullet_fill)
        y = draw_text_block(draw, x + 24, y, item, BODY_FONT, text_fill, max_width - 24, line_gap=7) + 16
    return y


def draw_arrow(draw: ImageDraw.ImageDraw, start: tuple[int, int], end: tuple[int, int], fill: str, width: int = 5) -> None:
    draw.line((start, end), fill=fill, width=width)
    angle = math.atan2(end[1] - start[1], end[0] - start[0])
    size = 13
    p2 = (int(end[0] - size * math.cos(angle - math.pi / 6)), int(end[1] - size * math.sin(angle - math.pi / 6)))
    p3 = (int(end[0] - size * math.cos(angle + math.pi / 6)), int(end[1] - size * math.sin(angle + math.pi / 6)))
    draw.polygon([end, p2, p3], fill=fill)


def hero_height(draw: ImageDraw.ImageDraw, hero: dict) -> int:
    left_width = 820
    right_width = CONTENT_WIDTH - left_width - 36
    total_left = 38
    total_left += measure_text(draw, hero["eyebrow"], EYEBROW_FONT, left_width, line_gap=6)
    total_left += 22
    total_left += measure_text(draw, hero["headline"], HEADLINE_FONT, left_width, line_gap=8)
    subtitle = hero.get("subtitle", "")
    if subtitle:
        total_left += 20
        total_left += measure_text(draw, subtitle, HERO_SUBTITLE_FONT, left_width, line_gap=6)
    total_left += 26
    total_left += measure_text(draw, hero["summary"], BODY_FONT, left_width, line_gap=8)
    total_left += 26
    chip_rows = 1
    chip_width = 0
    for chip in hero.get("chips", []):
        cw = int(draw.textlength(chip, font=CHIP_FONT)) + 28
        if chip_width and chip_width + cw + 12 > left_width:
            chip_rows += 1
            chip_width = cw
        else:
            chip_width = chip_width + 12 + cw if chip_width else cw
    total_left += chip_rows * 42
    total_left += 40

    total_right = 34
    for callout in hero.get("callouts", []):
        total_right += 40
        total_right += line_height(draw, BODY_BOLD_SMALL)
        total_right += 12
        total_right += measure_text(draw, callout["text"], BODY_SMALL, right_width - 44, line_gap=6)
        total_right += 26
    return max(360, max(total_left, total_right) + 26)


def draw_hero(draw: ImageDraw.ImageDraw, hero: dict, y: int) -> int:
    height = hero_height(draw, hero)
    x1 = PAGE_MARGIN
    x2 = WIDTH - PAGE_MARGIN
    y2 = y + height
    draw_card(draw, (x1, y, x2, y2), fill=SURFACE, outline=LINE, radius=38)

    draw.ellipse((x2 - 310, y + 46, x2 - 110, y + 246), fill=PRIMARY_SOFT)
    draw.ellipse((x2 - 200, y + 160, x2 - 40, y + 320), fill=ACCENT_SOFT)
    eyebrow_width = int(draw.textlength(hero["eyebrow"], font=EYEBROW_FONT)) + 44
    eyebrow_width = min(820, max(208, eyebrow_width))
    draw.rounded_rectangle((x1 + 32, y + 30, x1 + 32 + eyebrow_width, y + 74), radius=22, fill=PRIMARY)

    left_x = x1 + 42
    left_y = y + 38
    draw.text((left_x + 18, left_y + 8), hero["eyebrow"], font=EYEBROW_FONT, fill="#FFFFFF")
    left_y += 84
    left_y = draw_text_block(draw, left_x, left_y, hero["headline"], HEADLINE_FONT, TEXT, 820, line_gap=8)
    subtitle = hero.get("subtitle", "")
    if subtitle:
        left_y += 20
        left_y = draw_text_block(draw, left_x, left_y, subtitle, HERO_SUBTITLE_FONT, TEXT_SOFT, 820, line_gap=6)
    left_y += 24
    left_y = draw_text_block(draw, left_x, left_y, hero["summary"], BODY_FONT, TEXT_SOFT, 820, line_gap=8)
    left_y += 26

    chip_x = left_x
    chip_y = left_y
    row_limit = 820
    used = 0
    for idx, chip in enumerate(hero.get("chips", [])):
        fill = PRIMARY_SOFT if idx % 2 == 0 else ACCENT_SOFT
        text_fill = PRIMARY if idx % 2 == 0 else ACCENT
        chip_w = int(draw.textlength(chip, font=CHIP_FONT)) + 28
        if used and used + chip_w + 12 > row_limit:
            chip_y += 44
            chip_x = left_x
            used = 0
        rendered = draw_chip(draw, chip_x, chip_y, chip, fill=fill, text_fill=text_fill)
        chip_x += rendered + 12
        used += rendered + 12

    right_x = x1 + 860
    right_y = y + 48
    right_w = x2 - right_x - 28
    for callout in hero.get("callouts", []):
        accent = PRIMARY if callout.get("accent", "primary") == "primary" else ACCENT
        fill = PRIMARY_SOFT if accent == PRIMARY else ACCENT_SOFT
        body_h = measure_text(draw, callout["text"], BODY_SMALL, right_w - 44, line_gap=6)
        callout_h = 40 + line_height(draw, BODY_BOLD_SMALL) + 12 + body_h + 26
        draw_card(draw, (right_x, right_y, right_x + right_w, right_y + callout_h), fill=fill, outline=fill, radius=28, shadow=False)
        draw.rounded_rectangle((right_x + 18, right_y + 18, right_x + 26, right_y + callout_h - 18), radius=4, fill=accent)
        draw.text((right_x + 44, right_y + 22), callout["label"], font=BODY_BOLD_SMALL, fill=accent)
        draw_text_block(draw, right_x + 44, right_y + 58, callout["text"], BODY_SMALL, TEXT, right_w - 64, line_gap=6)
        right_y += callout_h + 18

    return y2 + 48


def pillars_height(draw: ImageDraw.ImageDraw, section: dict) -> int:
    col_gap = 24
    col_w = (CONTENT_WIDTH - col_gap) // 2
    rows = math.ceil(len(section["items"]) / 2)
    heights = []
    for item in section["items"]:
        title_h = measure_text(draw, item["title"], H3_FONT, col_w - 40, line_gap=4)
        body_h = measure_text(draw, item["body"], BODY_SMALL, col_w - 40, line_gap=6)
        heights.append(34 + title_h + 16 + body_h + 26 + 40)
    total = 92
    for row in range(rows):
        total += max(heights[row * 2: row * 2 + 2]) + 20
    return total


def draw_pillars(draw: ImageDraw.ImageDraw, section: dict, y: int) -> int:
    header_bottom = draw_section_header(draw, PAGE_MARGIN, y, section["title"], section.get("subtitle"))
    y = header_bottom + 28
    col_gap = 24
    col_w = (CONTENT_WIDTH - col_gap) // 2
    items = section["items"]
    heights = []
    for item in items:
        title_h = measure_text(draw, item["title"], H3_FONT, col_w - 40, line_gap=4)
        body_h = measure_text(draw, item["body"], BODY_SMALL, col_w - 40, line_gap=6)
        heights.append(34 + title_h + 16 + body_h + 26 + 40)

    for idx, item in enumerate(items):
        row = idx // 2
        col = idx % 2
        x1 = PAGE_MARGIN + col * (col_w + col_gap)
        y_offset = y + sum(max(heights[r * 2: r * 2 + 2]) + 20 for r in range(row))
        box_h = max(heights[row * 2: row * 2 + 2])
        fill = PRIMARY_SOFT if idx % 2 == 0 else ACCENT_SOFT
        accent = PRIMARY if idx % 2 == 0 else ACCENT
        draw_card(draw, (x1, y_offset, x1 + col_w, y_offset + box_h), fill=fill, outline=fill, radius=30)
        draw.rounded_rectangle((x1 + 22, y_offset + 20, x1 + 88, y_offset + 58), radius=18, fill=accent)
        draw.text((x1 + 42, y_offset + 28), item.get("badge", str(idx + 1)), font=BODY_BOLD_SMALL, fill="#FFFFFF")
        title_bottom = draw_text_block(draw, x1 + 22, y_offset + 78, item["title"], H3_FONT, TEXT, col_w - 40, line_gap=4)
        draw_text_block(draw, x1 + 22, title_bottom + 16, item["body"], BODY_SMALL, TEXT, col_w - 40, line_gap=6)

    return header_bottom + 28 + (pillars_height(draw, section) - 92) + 34


def step_card_height(draw: ImageDraw.ImageDraw, step: dict, card_w: int) -> int:
    content_w = card_w - 44
    title_h = measure_text(draw, step["title"], PIPELINE_TITLE_FONT, content_w, line_gap=5)
    total = 30 + title_h + 24
    for _, key in [("推理动作", "action"), ("核验依据", "verify"), ("纠偏方式", "repair")]:
        total += line_height(draw, BODY_BOLD_SMALL)
        total += 8
        total += measure_text(draw, step[key], BODY_SMALL, content_w, line_gap=6)
        total += 14
    return total + 24


def pipeline_height(draw: ImageDraw.ImageDraw, section: dict) -> int:
    intro_h = measure_text(draw, section.get("intro", ""), BODY_SMALL, CONTENT_WIDTH - 34, line_gap=6)
    card_w = CONTENT_WIDTH - 92
    total = 92 + intro_h + 20
    total += sum(step_card_height(draw, step, card_w) + 22 for step in section["steps"])
    return total


def draw_pipeline(draw: ImageDraw.ImageDraw, section: dict, y: int) -> int:
    header_bottom = draw_section_header(draw, PAGE_MARGIN, y, section["title"], section.get("intro"))
    y = header_bottom + 28
    rail_x = PAGE_MARGIN + 38
    card_x = PAGE_MARGIN + 92
    card_w = CONTENT_WIDTH - 92
    rail_top = y + 22
    rail_bottom = y + sum(step_card_height(draw, step, card_w) + 22 for step in section["steps"]) - 18
    draw.line((rail_x, rail_top, rail_x, rail_bottom), fill=PRIMARY, width=6)

    for idx, step in enumerate(section["steps"]):
        card_h = step_card_height(draw, step, card_w)
        circle_y = y + 28
        draw.ellipse((rail_x - 22, circle_y - 22, rail_x + 22, circle_y + 22), fill=PRIMARY if idx % 2 == 0 else ACCENT)
        number = str(step.get("index", idx + 1))
        nw, nh = text_size(draw, number, STEP_NO_FONT)
        draw.text((rail_x - nw / 2, circle_y - nh / 2 - 2), number, font=STEP_NO_FONT, fill="#FFFFFF")

        fill = SURFACE if idx % 2 == 0 else SURFACE_ALT
        accent = PRIMARY if idx % 2 == 0 else ACCENT
        draw_card(draw, (card_x, y, card_x + card_w, y + card_h), fill=fill, outline=LINE, radius=30)
        draw.rounded_rectangle((card_x + 22, y + 18, card_x + 152, y + 54), radius=18, fill=accent)
        draw.text((card_x + 40, y + 24), step.get("tag", "步骤"), font=BODY_BOLD_SMALL, fill="#FFFFFF")
        title_bottom = draw_text_block(draw, card_x + 22, y + 80, step["title"], PIPELINE_TITLE_FONT, TEXT, card_w - 44, line_gap=6)
        content_y = title_bottom + 22
        for label, key, label_fill in [("推理动作", "action", PRIMARY), ("核验依据", "verify", ACCENT), ("纠偏方式", "repair", TEXT)]:
            draw.text((card_x + 22, content_y), label, font=BODY_BOLD_SMALL, fill=label_fill)
            content_y += line_height(draw, BODY_BOLD_SMALL) + 8
            content_y = draw_text_block(draw, card_x + 22, content_y, step[key], BODY_SMALL, TEXT_SOFT, card_w - 44, line_gap=6) + 14
        y += card_h + 22

    return y + 18


def loop_height(draw: ImageDraw.ImageDraw, section: dict) -> int:
    return 760


def draw_loop(draw: ImageDraw.ImageDraw, section: dict, y: int) -> int:
    header_bottom = draw_section_header(draw, PAGE_MARGIN, y, section["title"], section.get("subtitle"))
    y = header_bottom + 32
    height = 640
    x1 = PAGE_MARGIN
    x2 = WIDTH - PAGE_MARGIN
    y2 = y + height
    draw_card(draw, (x1, y, x2, y2), fill=SURFACE, outline=LINE, radius=34)

    cx = WIDTH // 2
    cy = y + height // 2
    center_w = 360
    center_h = 210
    draw_card(draw, (cx - center_w // 2, cy - center_h // 2, cx + center_w // 2, cy + center_h // 2), fill=SURFACE_ALT, outline=LINE, radius=34)
    draw.text((cx - 126, cy - 58), section["center_title"], font=H3_FONT, fill=TEXT)
    draw_text_block(draw, cx - 148, cy - 6, section["center_body"], BODY_SMALL, TEXT_SOFT, 296, line_gap=6)

    radius_x = 460
    radius_y = 220
    node_positions = []
    nodes = section["nodes"]
    count = len(nodes)
    start_angle = -90
    for idx in range(count):
        angle = math.radians(start_angle + idx * (360 / count))
        node_positions.append((int(cx + math.cos(angle) * radius_x), int(cy + math.sin(angle) * radius_y)))

    for idx, (nx, ny) in enumerate(node_positions):
        next_nx, next_ny = node_positions[(idx + 1) % count]
        dx = next_nx - nx
        dy = next_ny - ny
        length = math.hypot(dx, dy) or 1
        start = (int(nx + dx / length * 84), int(ny + dy / length * 40))
        end = (int(next_nx - dx / length * 84), int(next_ny - dy / length * 40))
        draw_arrow(draw, start, end, PRIMARY if idx % 2 == 0 else ACCENT, width=4)

    for idx, ((nx, ny), node) in enumerate(zip(node_positions, nodes)):
        box = (nx - 122, ny - 72, nx + 122, ny + 72)
        fill = PRIMARY_SOFT if idx % 2 == 0 else ACCENT_SOFT
        accent = PRIMARY if idx % 2 == 0 else ACCENT
        draw_card(draw, box, fill=fill, outline=fill, radius=30, shadow=False)
        draw.rounded_rectangle((box[0] + 16, box[1] + 14, box[0] + 56, box[1] + 44), radius=15, fill=accent)
        draw.text((box[0] + 30, box[1] + 19), str(idx + 1), font=CHIP_FONT, fill="#FFFFFF")
        draw.text((box[0] + 66, box[1] + 15), node["title"], font=BODY_BOLD_SMALL, fill=TEXT)
        draw_text_block(draw, box[0] + 18, box[1] + 54, node["body"], BODY_SMALL, TEXT_SOFT, 208, line_gap=5)

    note_y = y2 - 58
    draw.rounded_rectangle((x1 + 24, note_y - 12, x2 - 24, note_y + 26), radius=18, fill=PRIMARY_SOFT)
    draw.text((x1 + 42, note_y - 2), section["footer_note"], font=BODY_BOLD_SMALL, fill=TEXT)
    return y2 + 38


def comparison_height(draw: ImageDraw.ImageDraw, section: dict) -> int:
    col_w = CONTENT_WIDTH // 2 - 12
    left_h = 54 + line_height(draw, H3_FONT) + 14 + measure_text(draw, section["left_subtitle"], BODY_SMALL, col_w - 44, line_gap=6) + 18
    left_h += sum(measure_text(draw, item, BODY_SMALL, col_w - 68, line_gap=6) + 16 for item in section["left_points"])
    right_h = 54 + line_height(draw, H3_FONT) + 14 + measure_text(draw, section["right_subtitle"], BODY_SMALL, col_w - 44, line_gap=6) + 18
    right_h += sum(measure_text(draw, item, BODY_SMALL, col_w - 68, line_gap=6) + 16 for item in section["right_points"])
    return 92 + max(left_h, right_h)


def draw_comparison(draw: ImageDraw.ImageDraw, section: dict, y: int) -> int:
    header_bottom = draw_section_header(draw, PAGE_MARGIN, y, section["title"], section.get("subtitle"))
    y = header_bottom + 28
    col_gap = 24
    col_w = (CONTENT_WIDTH - col_gap) // 2
    panels = [
        (PAGE_MARGIN, section["left_title"], section["left_subtitle"], section["left_points"], ACCENT, ACCENT_SOFT),
        (PAGE_MARGIN + col_w + col_gap, section["right_title"], section["right_subtitle"], section["right_points"], PRIMARY, PRIMARY_SOFT),
    ]
    max_bottom = y
    for x1, title, subtitle, points, accent, fill in panels:
        body_h = 54 + line_height(draw, H3_FONT) + 14 + measure_text(draw, subtitle, BODY_SMALL, col_w - 44, line_gap=6) + 18
        body_h += sum(measure_text(draw, item, BODY_SMALL, col_w - 68, line_gap=6) + 16 for item in points)
        draw_card(draw, (x1, y, x1 + col_w, y + body_h), fill=fill, outline=fill, radius=32)
        draw.rounded_rectangle((x1 + 20, y + 18, x1 + col_w - 20, y + 52), radius=17, fill=accent)
        draw.text((x1 + 32, y + 24), title, font=BODY_BOLD_SMALL, fill="#FFFFFF")
        body_y = y + 76
        body_y = draw_text_block(draw, x1 + 22, body_y, subtitle, BODY_SMALL, TEXT_SOFT, col_w - 44, line_gap=6) + 16
        body_y = draw_bullets(draw, x1 + 22, body_y, points, col_w - 44, accent, TEXT)
        max_bottom = max(max_bottom, y + body_h)
    return max_bottom + 38


def grid_cards_height(draw: ImageDraw.ImageDraw, section: dict) -> int:
    col_gap = 24
    col_w = (CONTENT_WIDTH - col_gap) // 2
    heights = []
    for card in section["cards"]:
        title_h = measure_text(draw, card["title"], H3_FONT, col_w - 62, line_gap=4)
        body_h = measure_text(draw, card["body"], BODY_SMALL, col_w - 62, line_gap=6)
        heights.append(32 + title_h + 14 + body_h + 22)
    total = 92
    for row in range(math.ceil(len(heights) / 2)):
        total += max(heights[row * 2: row * 2 + 2]) + 20
    return total


def draw_grid_cards(draw: ImageDraw.ImageDraw, section: dict, y: int) -> int:
    header_bottom = draw_section_header(draw, PAGE_MARGIN, y, section["title"], section.get("subtitle"))
    y = header_bottom + 28
    col_gap = 24
    col_w = (CONTENT_WIDTH - col_gap) // 2
    heights = []
    for card in section["cards"]:
        title_h = measure_text(draw, card["title"], H3_FONT, col_w - 62, line_gap=4)
        body_h = measure_text(draw, card["body"], BODY_SMALL, col_w - 62, line_gap=6)
        heights.append(32 + title_h + 14 + body_h + 22)

    for idx, card in enumerate(section["cards"]):
        row = idx // 2
        col = idx % 2
        row_h = max(heights[row * 2: row * 2 + 2])
        x1 = PAGE_MARGIN + col * (col_w + col_gap)
        y1 = y + sum(max(heights[r * 2: r * 2 + 2]) + 20 for r in range(row))
        accent = PRIMARY if card.get("accent", "primary") == "primary" else ACCENT
        draw_card(draw, (x1, y1, x1 + col_w, y1 + row_h), fill=SURFACE_ALT, outline=LINE, radius=30)
        draw.rounded_rectangle((x1 + 18, y1 + 18, x1 + 26, y1 + row_h - 18), radius=4, fill=accent)
        title_bottom = draw_text_block(draw, x1 + 40, y1 + 22, card["title"], H3_FONT, TEXT, col_w - 62, line_gap=4)
        draw_text_block(draw, x1 + 40, title_bottom + 14, card["body"], BODY_SMALL, TEXT_SOFT, col_w - 62, line_gap=6)

    return header_bottom + 28 + (grid_cards_height(draw, section) - 92) + 34


def takeaways_height(draw: ImageDraw.ImageDraw, section: dict) -> int:
    col_gap = 22
    col_w = (CONTENT_WIDTH - col_gap * 2) // 3
    item_heights = []
    for item in section["items"]:
        title_h = measure_text(draw, item["title"], H3_FONT, col_w - 36, line_gap=4)
        body_h = measure_text(draw, item["body"], BODY_SMALL, col_w - 36, line_gap=6)
        item_heights.append(26 + title_h + 14 + body_h + 22 + 48)
    closing_h = measure_text(draw, section["closing"], BODY_FONT, CONTENT_WIDTH - 52, line_gap=8)
    return 92 + max(item_heights) + 24 + 44 + closing_h + 26


def draw_takeaways(draw: ImageDraw.ImageDraw, section: dict, y: int) -> int:
    header_bottom = draw_section_header(draw, PAGE_MARGIN, y, section["title"], section.get("subtitle"))
    y = header_bottom + 28
    col_gap = 22
    col_w = (CONTENT_WIDTH - col_gap * 2) // 3
    item_heights = []
    for item in section["items"]:
        title_h = measure_text(draw, item["title"], H3_FONT, col_w - 36, line_gap=4)
        body_h = measure_text(draw, item["body"], BODY_SMALL, col_w - 36, line_gap=6)
        item_heights.append(26 + title_h + 14 + body_h + 22 + 48)
    row_h = max(item_heights)

    for idx, item in enumerate(section["items"]):
        x1 = PAGE_MARGIN + idx * (col_w + col_gap)
        accent = PRIMARY if idx != 1 else ACCENT
        fill = PRIMARY_SOFT if idx != 1 else ACCENT_SOFT
        draw_card(draw, (x1, y, x1 + col_w, y + row_h), fill=fill, outline=fill, radius=30)
        draw.rounded_rectangle((x1 + 18, y + 18, x1 + 60, y + 52), radius=15, fill=accent)
        draw.text((x1 + 30, y + 23), str(idx + 1), font=CHIP_FONT, fill="#FFFFFF")
        title_bottom = draw_text_block(draw, x1 + 18, y + 74, item["title"], H3_FONT, TEXT, col_w - 36, line_gap=4)
        draw_text_block(draw, x1 + 18, title_bottom + 14, item["body"], BODY_SMALL, TEXT, col_w - 36, line_gap=6)

    y += row_h + 24
    closing_h = 44 + measure_text(draw, section["closing"], BODY_FONT, CONTENT_WIDTH - 52, line_gap=8) + 26
    draw_card(draw, (PAGE_MARGIN, y, WIDTH - PAGE_MARGIN, y + closing_h), fill=SURFACE, outline=LINE, radius=30)
    draw.rounded_rectangle((PAGE_MARGIN + 22, y + 18, PAGE_MARGIN + 176, y + 54), radius=18, fill=PRIMARY)
    draw.text((PAGE_MARGIN + 44, y + 24), "最终判断", font=BODY_BOLD_SMALL, fill="#FFFFFF")
    draw_text_block(draw, PAGE_MARGIN + 22, y + 78, section["closing"], BODY_FONT, TEXT, CONTENT_WIDTH - 44, line_gap=8)
    return y + closing_h + 36


SECTION_RENDERERS = {
    "pillars": (pillars_height, draw_pillars),
    "pipeline": (pipeline_height, draw_pipeline),
    "loop": (loop_height, draw_loop),
    "comparison": (comparison_height, draw_comparison),
    "grid_cards": (grid_cards_height, draw_grid_cards),
    "takeaways": (takeaways_height, draw_takeaways),
}


def estimate_total_height(draw: ImageDraw.ImageDraw, content: dict) -> int:
    total = 70
    total += hero_height(draw, content["hero"]) + 54
    for section in content["sections"]:
        estimator, _ = SECTION_RENDERERS[section["type"]]
        total += estimator(draw, section) + 22
    if content.get("footer"):
        total += 80
    return max(MIN_HEIGHT, total + BOTTOM_SAFE_PADDING)


def draw_background(draw: ImageDraw.ImageDraw, height: int, issue_text: str | None = None) -> None:
    draw.rectangle((0, 0, WIDTH, height), fill=BG)
    draw.rectangle((0, 0, WIDTH, 180), fill="#08192B")
    draw.ellipse((WIDTH - 320, -90, WIDTH + 140, 220), fill=PRIMARY_SOFT)
    draw.ellipse((-160, height - 220, 260, height + 120), fill=ACCENT_SOFT)
    if issue_text:
        issue_width = int(draw.textlength(issue_text, font=ISSUE_FONT))
        text_x = PAGE_MARGIN
        text_y = 28
        draw.text((text_x, text_y), issue_text, font=ISSUE_FONT, fill=PRIMARY)
        underline_y = text_y + line_height(draw, ISSUE_FONT) + 10
        underline_w = issue_width + 12
        draw.rounded_rectangle((text_x, underline_y, text_x + underline_w, underline_y + 8), radius=4, fill=ACCENT)


def main() -> None:
    input_path = resolve_input_path()
    content = json.loads(input_path.read_text(encoding="utf-8-sig"))
    output_path = input_path.with_suffix(".png")

    measure_image = Image.new("RGB", (WIDTH, 10), BG)
    measure_draw = ImageDraw.Draw(measure_image)
    target_height = estimate_total_height(measure_draw, content) + CANVAS_SLACK

    base = Image.new("RGB", (WIDTH, target_height), BG)
    draw = ImageDraw.Draw(base)
    issue_text = content.get("document", {}).get("issue")
    draw_background(draw, target_height, issue_text)

    y = 96
    title = content.get("document", {}).get("title")
    topic = content.get("document", {}).get("topic")
    if title:
        draw.text((PAGE_MARGIN, y - 12), title, font=TITLE_FONT, fill=TEXT)
        y += line_height(draw, TITLE_FONT) + 12
    if topic:
        y = draw_text_block(draw, PAGE_MARGIN, y, topic, BODY_FONT, TEXT_SOFT, CONTENT_WIDTH, line_gap=6) + 26

    y = draw_hero(draw, content["hero"], y)

    for section in content["sections"]:
        _, renderer = SECTION_RENDERERS[section["type"]]
        y = renderer(draw, section, y)
        y += 22

    if content.get("footer"):
        footer_y = y + 10
        draw.rounded_rectangle((PAGE_MARGIN, footer_y, WIDTH - PAGE_MARGIN, footer_y + 56), radius=24, fill=SURFACE_ALT)
        draw_text_block(draw, PAGE_MARGIN + 24, footer_y + 17, content["footer"], FOOTER_FONT, TEXT_SOFT, CONTENT_WIDTH - 48, line_gap=6)
        y = footer_y + 72

    crop_bottom = min(target_height, y + BOTTOM_SAFE_PADDING)
    final = base.crop((0, 0, WIDTH, crop_bottom))
    final.save(output_path, quality=95)
    print(output_path)


if __name__ == "__main__":
    main()
