import json
import re
import sys
from pathlib import Path
import tkinter as tk
from tkinter import filedialog

from PIL import Image, ImageDraw, ImageFont, ImageOps


WIDTH = 1440
MIN_HEIGHT = 2400
PAGE_MARGIN = 90
CONTENT_WIDTH = WIDTH - PAGE_MARGIN * 2
SCRIPT_DIR = Path(__file__).resolve().parent
CURRENT_CONTENT_DIR = SCRIPT_DIR

FONT_SANS = r"C:\Windows\Fonts\msyh.ttc"
FONT_BOLD = r"C:\Windows\Fonts\msyhbd.ttc"
FONT_BANK_GOTHIC = r"C:\Windows\Fonts\bgothm.ttf"
FONT_CHINESE_TITLE_CANDIDATES = [
    r"C:\Windows\Fonts\FZXBSJW.TTF",
    r"C:\Windows\Fonts\STSONG.TTF",
    FONT_BOLD,
]

BG = "#07090D"
TEXT = "#F5F7FA"
SUBTEXT = "#B7C0CC"
ROSE = "#F04E98"
YELLOW = "#FFD84D"
BLUE = "#0000FF"
RED = "#D92D20"
INK = "#FFFFFF"
REF_BG = "#0E1622"
REF_LINE = "#273244"
CASE_GREEN = "#007000"


def load_font(path: str, size: int):
    return ImageFont.truetype(path, size=size)


def load_first_available_font(paths, size: int):
    for path in paths:
        if Path(path).exists():
            return load_font(path, size=size)
    return load_font(FONT_BOLD, size=size)


TITLE_FONT = load_font(FONT_BOLD, 88)
TITLE_EN_FONT = load_first_available_font([FONT_BANK_GOTHIC, FONT_BOLD], 54)
TITLE_ZH_FONT = load_first_available_font(FONT_CHINESE_TITLE_CANDIDATES, 82)
SECTION_FONT = load_font(FONT_BOLD, 42)
BODY_FONT = load_font(FONT_SANS, 28)
BODY_BOLD = load_font(FONT_BOLD, 28)
BODY_LARGE = load_font(FONT_BOLD, 40)
BODY_MEDIUM = load_font(FONT_SANS, 24)
BODY_MEDIUM_BOLD = load_font(FONT_BOLD, 24)
SMALL_FONT = load_font(FONT_SANS, 24)
SMALL_BOLD = load_font(FONT_BOLD, 24)
TAG_FONT = load_font(FONT_BOLD, 28)
INTRO_FONT = load_font(FONT_SANS, 32)
INTRO_BOLD = load_font(FONT_BOLD, 32)
INTRO_HIGHLIGHT = load_font(FONT_BOLD, 36)
CAPTION_FONT = load_font(FONT_SANS, 22)
CAPTION_BOLD = load_font(FONT_BOLD, 22)
REF_TITLE_FONT = load_font(FONT_BOLD, 26)
REF_META_FONT = load_font(FONT_SANS, 22)
REF_META_BOLD = load_font(FONT_BOLD, 22)
KEYWORD_PATTERN = re.compile(r"\*\*(.+?)\*\*")
LATIN_TITLE_PATTERN = re.compile(r"[A-Za-z]")
ZH_TITLE_PATTERN = re.compile(r"[\u4e00-\u9fff]")


def choose_json_file() -> Path | None:
    root = tk.Tk()
    root.withdraw()
    try:
        root.attributes("-topmost", True)
    except Exception:
        pass
    root.update()
    selected = filedialog.askopenfilename(
        title="选择要生成图片的 JSON 文件",
        initialdir=SCRIPT_DIR,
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

    try:
        selected = choose_json_file()
    except Exception as exc:
        raise SystemExit(f"打开 JSON 选择窗口失败：{exc}")

    if selected is None:
        raise SystemExit("未选择 JSON 文件，已取消生成。")
    return selected


def wrap_text(draw, text, text_font, max_width):
    lines = []
    for paragraph in text.split("\n"):
        if not paragraph.strip():
            lines.append("")
            continue
        current = ""
        for ch in paragraph:
            trial = current + ch
            if not current or draw.textlength(trial, font=text_font) <= max_width:
                current = trial
            else:
                lines.append(current)
                current = ch
        if current:
            lines.append(current)
    return lines


def wrap_words(draw, text, text_font, max_width, letter_spacing=0):
    words = text.split()
    if not words:
        return []
    lines = []
    current = words[0]
    for word in words[1:]:
        trial = f"{current} {word}"
        if measure_spaced_text(draw, trial, text_font, letter_spacing) <= max_width:
            current = trial
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def measure_spaced_text(draw, text, text_font, letter_spacing=0):
    if not text:
        return 0
    width = 0
    for idx, ch in enumerate(text):
        width += draw.textlength(ch, font=text_font)
        if idx < len(text) - 1:
            width += letter_spacing
    return width


def draw_spaced_text(draw, x, y, text, text_font, fill, letter_spacing=0):
    cursor_x = x
    for idx, ch in enumerate(text):
        draw.text((cursor_x, y), ch, font=text_font, fill=fill)
        cursor_x += draw.textlength(ch, font=text_font)
        if idx < len(text) - 1:
            cursor_x += letter_spacing
    return cursor_x


def split_cover_title(title: str):
    lines = [line.strip() for line in str(title).split("\n") if line.strip()]
    english_lines = [line for line in lines if LATIN_TITLE_PATTERN.search(line)]
    chinese_lines = [line for line in lines if ZH_TITLE_PATTERN.search(line)]
    other_lines = [line for line in lines if line not in english_lines and line not in chinese_lines]
    english = " ".join(english_lines).strip()
    chinese = "\n".join(chinese_lines).strip()
    fallback = "\n".join(other_lines).strip()
    return english, chinese, fallback


def get_line_height(draw, text_font):
    bbox = draw.textbbox((0, 0), "娴嬭瘯Ag", font=text_font)
    return bbox[3] - bbox[1]


def draw_text_block(draw, x, y, text, text_font, fill, max_width, line_gap=10):
    lines = wrap_text(draw, text, text_font, max_width)
    line_height = get_line_height(draw, text_font)
    for line in lines:
        draw.text((x, y), line, font=text_font, fill=fill)
        y += line_height + line_gap
    return y - (line_gap if lines else 0)


def measure_text_block(draw, text, text_font, max_width, line_gap=10):
    lines = wrap_text(draw, text, text_font, max_width)
    if not lines:
        return 0
    return len(lines) * get_line_height(draw, text_font) + (len(lines) - 1) * line_gap


def tokenize_emphasis(text: str):
    tokens = []
    cursor = 0
    for match in KEYWORD_PATTERN.finditer(text):
        if match.start() > cursor:
            tokens.append((text[cursor:match.start()], False))
        tokens.append((match.group(1), True))
        cursor = match.end()
    if cursor < len(text):
        tokens.append((text[cursor:], False))
    return tokens or [("", False)]


def wrap_rich_text(draw, text, max_width, base_font=BODY_FONT, bold_font=BODY_BOLD):
    paragraphs = text.split("\n")
    wrapped_lines = []
    for paragraph in paragraphs:
        if not paragraph.strip():
            wrapped_lines.append([])
            continue
        tokens = tokenize_emphasis(paragraph)
        current_line = []
        current_width = 0
        for segment_text, is_bold in tokens:
            font = bold_font if is_bold else base_font
            for ch in segment_text:
                ch_width = draw.textlength(ch, font=font)
                if not current_line or current_width + ch_width <= max_width:
                    current_line.append((ch, is_bold))
                    current_width += ch_width
                else:
                    wrapped_lines.append(current_line)
                    current_line = [(ch, is_bold)]
                    current_width = ch_width
        if current_line:
            wrapped_lines.append(current_line)
    return wrapped_lines


def draw_rich_text_block(
    draw,
    x,
    y,
    text,
    max_width,
    base_fill=TEXT,
    highlight_fill=None,
    line_gap=8,
    base_font=BODY_FONT,
    bold_font=BODY_BOLD,
):
    highlight_fill = base_fill if highlight_fill is None else highlight_fill
    lines = wrap_rich_text(draw, text, max_width, base_font=base_font, bold_font=bold_font)
    line_height = get_line_height(draw, base_font)
    for line in lines:
        cursor_x = x
        for ch, is_bold in line:
            font = bold_font if is_bold else base_font
            fill = highlight_fill if is_bold else base_fill
            draw.text((cursor_x, y), ch, font=font, fill=fill)
            cursor_x += draw.textlength(ch, font=font)
        y += line_height + line_gap
    return y - (line_gap if lines else 0)


def measure_rich_text_block(draw, text, max_width, line_gap=8, base_font=BODY_FONT, bold_font=BODY_BOLD):
    lines = wrap_rich_text(draw, text, max_width, base_font=base_font, bold_font=bold_font)
    if not lines:
        return 0
    return len(lines) * get_line_height(draw, base_font) + (len(lines) - 1) * line_gap


def draw_auto_text_block(
    draw,
    x,
    y,
    text,
    max_width,
    fill,
    line_gap=10,
    base_font=BODY_FONT,
    bold_font=BODY_BOLD,
    highlight_fill=None,
):
    text = str(text)
    if "**" in text:
        return draw_rich_text_block(
            draw,
            x,
            y,
            text,
            max_width,
            base_fill=fill,
            highlight_fill=fill if highlight_fill is None else highlight_fill,
            line_gap=line_gap,
            base_font=base_font,
            bold_font=bold_font,
        )
    return draw_text_block(draw, x, y, text, base_font, fill, max_width, line_gap=line_gap)


def measure_auto_text_block(draw, text, max_width, line_gap=10, base_font=BODY_FONT, bold_font=BODY_BOLD):
    text = str(text)
    if "**" in text:
        return measure_rich_text_block(draw, text, max_width, line_gap=line_gap, base_font=base_font, bold_font=bold_font)
    return measure_text_block(draw, text, base_font, max_width, line_gap=line_gap)


def card(base, box, fill, outline, width=3):
    ImageDraw.Draw(base).rectangle(box, fill=fill, outline=outline, width=width)


def draw_pill(draw, x, y, text, font, fill, text_fill=INK, padding_x=16, height=36, radius=14):
    pill_width = int(draw.textlength(text, font=font)) + padding_x * 2
    draw.rounded_rectangle((x, y, x + pill_width, y + height), radius=radius, fill=fill)
    text_y = y + max(0, (height - get_line_height(draw, font)) // 2 - 1)
    draw.text((x + padding_x, text_y), text, font=font, fill=text_fill)
    return pill_width


def measure_pill_rows(draw, items, font, max_width, padding_x=14, height=34, col_gap=10, row_gap=10):
    if not items:
        return 0
    cursor_x = 0
    total_height = height
    for item in items:
        pill_width = int(draw.textlength(item, font=font)) + padding_x * 2
        if cursor_x and cursor_x + pill_width > max_width:
            cursor_x = 0
            total_height += height + row_gap
        cursor_x += pill_width + col_gap
    return total_height


def draw_pill_rows(draw, x, y, items, font, max_width, fill, text_fill=INK, padding_x=14, height=34, col_gap=10, row_gap=10):
    cursor_x = x
    row_start_x = x
    row_y = y
    for item in items:
        pill_width = int(draw.textlength(item, font=font)) + padding_x * 2
        if cursor_x > row_start_x and cursor_x + pill_width > row_start_x + max_width:
            cursor_x = row_start_x
            row_y += height + row_gap
        draw_pill(draw, cursor_x, row_y, item, font, fill, text_fill=text_fill, padding_x=padding_x, height=height, radius=14)
        cursor_x += pill_width + col_gap
    return row_y + height


def bullet_list(draw, x, y, items, max_width, dot_color, text_color=TEXT):
    for item in items:
        draw.ellipse((x, y + 12, x + 10, y + 22), fill=dot_color)
        y = draw_auto_text_block(
            draw,
            x + 26,
            y,
            item,
            max_width - 26,
            text_color,
            line_gap=8,
            base_font=BODY_FONT,
            bold_font=BODY_BOLD,
            highlight_fill=text_color,
        ) + 18
    return y


def get_concept_node_positions(node_count):
    presets = {
        1: [(0.5, 0.16)],
        2: [(0.24, 0.22), (0.76, 0.22)],
        3: [(0.5, 0.12), (0.2, 0.6), (0.8, 0.6)],
        4: [(0.5, 0.12), (0.82, 0.46), (0.5, 0.8), (0.18, 0.46)],
        5: [(0.5, 0.1), (0.8, 0.3), (0.7, 0.78), (0.3, 0.78), (0.2, 0.3)],
    }
    return presets.get(node_count) or presets[4]


def resolve_asset_path(asset_path):
    if not asset_path:
        return None
    candidate = Path(str(asset_path)).expanduser()
    if not candidate.is_absolute():
        candidate = (CURRENT_CONTENT_DIR / candidate).resolve()
    return candidate


def draw_image_to_box(base, draw, asset_path, box, fit="cover", bg_fill="#111C2B", outline="#314055"):
    x1, y1, x2, y2 = [int(v) for v in box]
    draw.rounded_rectangle((x1, y1, x2, y2), radius=20, fill=bg_fill, outline=outline, width=2)
    asset = resolve_asset_path(asset_path)
    inner = (x1 + 4, y1 + 4, x2 - 4, y2 - 4)
    inner_w = max(1, inner[2] - inner[0])
    inner_h = max(1, inner[3] - inner[1])

    if asset is None or not asset.exists():
        placeholder = asset.name if asset else "missing image"
        draw.text((x1 + 24, y1 + 20), "待放入图片", font=BODY_BOLD, fill=INK)
        draw_auto_text_block(draw, x1 + 24, y1 + 60, placeholder, inner_w - 40, SUBTEXT, line_gap=6, base_font=CAPTION_FONT, bold_font=CAPTION_BOLD, highlight_fill=SUBTEXT)
        return

    with Image.open(asset) as image:
        image = image.convert("RGBA")
        if fit == "contain":
            rendered = ImageOps.contain(image, (inner_w, inner_h), method=Image.Resampling.LANCZOS)
            canvas = Image.new("RGBA", (inner_w, inner_h), bg_fill)
            paste_x = (inner_w - rendered.width) // 2
            paste_y = (inner_h - rendered.height) // 2
            canvas.paste(rendered, (paste_x, paste_y), rendered)
            rendered = canvas
        else:
            rendered = ImageOps.fit(image, (inner_w, inner_h), method=Image.Resampling.LANCZOS)

        mask = Image.new("L", (inner_w, inner_h), 0)
        ImageDraw.Draw(mask).rounded_rectangle((0, 0, inner_w, inner_h), radius=16, fill=255)
        base.paste(rendered, (inner[0], inner[1]), mask)


def draw_section_label(draw, x, y, text, width=None):
    label_width = width or max(360, int(draw.textlength(text, font=SECTION_FONT)) + 36)
    label_width = min(CONTENT_WIDTH, label_width)
    draw.rectangle((x, y, x + label_width, y + 56), fill=RED)
    draw.text((x + 8, y + 10), text, font=SECTION_FONT, fill=INK)
    return y + 56


def draw_bullet_section(draw, x, y, section):
    y = draw_section_label(draw, x, y, section["title"]) + 28
    note_label = section.get("note_label")
    note_text = section.get("note_text")
    if note_text and not note_label:
        y = draw_auto_text_block(
            draw,
            x + 6,
            y,
            note_text,
            CONTENT_WIDTH - 6,
            ROSE,
            line_gap=8,
            base_font=BODY_FONT,
            bold_font=BODY_BOLD,
            highlight_fill=ROSE,
        ) + 30
    y = bullet_list(draw, x + 6, y, section["items"], CONTENT_WIDTH - 6, dot_color=YELLOW)
    if note_label and note_text:
        note_y = y + 8
        draw.text((x + 6, note_y), note_label, font=BODY_BOLD, fill=ROSE)
        note_x = x + 6 + int(draw.textlength(note_label, font=BODY_BOLD)) + 12
        note_bottom = draw_auto_text_block(
            draw,
            note_x,
            note_y,
            note_text,
            WIDTH - PAGE_MARGIN - note_x,
            ROSE,
            line_gap=8,
            base_font=BODY_FONT,
            bold_font=BODY_BOLD,
            highlight_fill=ROSE,
        )
        y = max(note_bottom, note_y + get_line_height(draw, BODY_BOLD)) + 24
    return y


def draw_headline_bullet_section(base, draw, x, y, section):
    y = draw_section_label(draw, x, y, section["title"], width=700) + 28
    card_top = y
    entries = section["items"]
    col_gap = 26
    row_gap = 22
    col_width = (CONTENT_WIDTH - 56 - col_gap) // 2
    inner_padding = 22
    title_gap = 10
    body_gap = 8

    item_heights = []
    parsed_entries = []
    for entry in entries:
        title, _, body = entry.partition("：")
        parsed_entries.append((title, body or title))
        body_text = body or title
        body_height = measure_auto_text_block(draw, body_text, col_width - inner_padding * 2, line_gap=body_gap, base_font=BODY_MEDIUM, bold_font=BODY_MEDIUM_BOLD)
        item_heights.append(inner_padding * 2 + get_line_height(draw, BODY_LARGE) + title_gap + body_height)

    row_heights = []
    for idx in range(0, len(item_heights), 2):
        row_heights.append(max(item_heights[idx:idx + 2]))

    card_height = 46
    for row_height in row_heights:
        card_height += row_height + row_gap
    card_bottom = card_top + card_height
    card(base, (x, card_top, WIDTH - PAGE_MARGIN, card_bottom), REF_BG, REF_LINE)

    start_x = x + 28
    start_y = card_top + 34

    for idx, (title, body) in enumerate(parsed_entries):
        row = idx // 2
        col = idx % 2
        row_height = row_heights[row]
        item_x = start_x + col * (col_width + col_gap)
        item_y = start_y + sum(row_heights[:row]) + row_gap * row
        item_box_bottom = item_y + row_height
        draw.rounded_rectangle(
            (item_x, item_y, item_x + col_width, item_box_bottom),
            radius=20,
            fill="#111C2B",
            outline="#314055",
            width=2,
        )
        title_y = item_y + inner_padding
        draw.text((item_x + inner_padding, title_y), title, font=BODY_LARGE, fill=INK)
        draw_auto_text_block(draw, item_x + inner_padding, title_y + get_line_height(draw, BODY_LARGE) + title_gap, body, col_width - inner_padding * 2, TEXT, line_gap=body_gap, base_font=BODY_MEDIUM, bold_font=BODY_MEDIUM_BOLD, highlight_fill=TEXT)

    y = card_bottom + 22
    note_label = section.get("note_label")
    note_text = section.get("note_text")
    if note_label and note_text:
        note_y = y + 8
        draw.text((x + 6, note_y), note_label, font=BODY_BOLD, fill=ROSE)
        note_x = x + 6 + int(draw.textlength(note_label, font=BODY_BOLD)) + 12
        note_bottom = draw_auto_text_block(draw, note_x, note_y, note_text, WIDTH - PAGE_MARGIN - note_x, ROSE, line_gap=8, base_font=BODY_FONT, bold_font=BODY_BOLD, highlight_fill=ROSE)
        y = max(note_bottom, note_y + get_line_height(draw, BODY_BOLD)) + 24
    return y


def draw_text_section(base, draw, section, y):
    title_width = max(620, int(draw.textlength(section["title"], font=SECTION_FONT)) + 40)
    y = draw_section_label(draw, PAGE_MARGIN, y, section["title"], width=title_width) + 28
    body_width = CONTENT_WIDTH - 52
    body_x = PAGE_MARGIN + 26
    paragraphs = section["paragraphs"]
    note_label = section.get("note_label")
    note_text = section.get("note_text")

    card_height = 64
    if note_label and note_text:
        note_x = body_x + int(draw.textlength(note_label, font=BODY_BOLD)) + 12
        note_text_width = WIDTH - PAGE_MARGIN - note_x - 26
        card_height += max(
            get_line_height(draw, BODY_BOLD),
            measure_auto_text_block(draw, note_text, note_text_width, line_gap=8, base_font=BODY_FONT, bold_font=BODY_BOLD),
        ) + 24
    for idx, paragraph in enumerate(paragraphs):
        card_height += measure_auto_text_block(draw, paragraph, body_width, line_gap=10, base_font=INTRO_FONT, bold_font=INTRO_BOLD)
        if idx < len(paragraphs) - 1:
            card_height += 22

    card_top = y
    card_bottom = card_top + card_height
    card(base, (PAGE_MARGIN, card_top, WIDTH - PAGE_MARGIN, card_bottom), "#111C2B", "#273244")

    cursor_y = card_top + 34
    if note_label and note_text:
        draw.text((body_x, cursor_y), note_label, font=BODY_BOLD, fill=ROSE)
        note_x = body_x + int(draw.textlength(note_label, font=BODY_BOLD)) + 12
        note_bottom = draw_auto_text_block(
            draw,
            note_x,
            cursor_y,
            note_text,
            WIDTH - PAGE_MARGIN - note_x - 26,
            ROSE,
            line_gap=8,
            base_font=BODY_FONT,
            bold_font=BODY_BOLD,
            highlight_fill=ROSE,
        )
        cursor_y = max(note_bottom, cursor_y + get_line_height(draw, BODY_BOLD)) + 24
    for idx, paragraph in enumerate(paragraphs):
        cursor_y = draw_auto_text_block(draw, body_x, cursor_y, paragraph, body_width, TEXT, line_gap=10, base_font=INTRO_FONT, bold_font=INTRO_BOLD, highlight_fill=TEXT)
        if idx < len(paragraphs) - 1:
            cursor_y += 22
    return card_bottom + 88


def get_case_compare_layout(draw, section):
    methods = section["methods"]
    variant = section.get("variant")
    columns = 2 if len(methods) > 1 else 1
    col_gap = 24
    card_width = (CONTENT_WIDTH - col_gap * (columns - 1)) // columns
    method_title_font = load_font(FONT_BOLD, 32)
    method_en_font = load_font(FONT_SANS, 20)
    body_font = load_font(FONT_SANS, 22)
    body_bold = load_font(FONT_BOLD, 22)
    field_gap = 14
    inner_padding_x = 22
    method_colors = section.get("method_colors") or [INK, INK, INK, INK]
    field_keys = section.get("field_order") or ["definition", "result", "strength", "best_for"]
    field_labels = {
        "definition": "核心做法",
        "result": "在本案例里",
        "strength": "最大优点",
        "best_for": "更适合",
    }
    header_height = 92

    if variant == "concept_map":
        center_font = load_font(FONT_BOLD, 24)
        node_font = load_font(FONT_SANS, 20)
        tag_font = load_font(FONT_BOLD, 18)
        header_height = 110
        graph_height = 280
        takeaway_font = load_font(FONT_SANS, 21)
        takeaway_bold = load_font(FONT_BOLD, 21)
        card_heights = []
        for method in methods:
            body_height = header_height + graph_height + 18
            takeaway = method.get("takeaway", "")
            if takeaway:
                body_height += 30
                body_height += measure_auto_text_block(
                    draw,
                    takeaway,
                    card_width - inner_padding_x * 2,
                    line_gap=6,
                    base_font=takeaway_font,
                    bold_font=takeaway_bold,
                ) + 12
            card_heights.append(body_height)
    elif variant == "image_cards":
        tag_font = load_font(FONT_BOLD, 18)
        chip_font = load_font(FONT_BOLD, 18)
        caption_font = load_font(FONT_SANS, 21)
        caption_bold = load_font(FONT_BOLD, 21)
        header_height = 110
        image_height = int(section.get("image_height", 260))
        card_heights = []
        for method in methods:
            body_height = header_height + image_height + 16
            highlights = method.get("highlights", [])
            if highlights:
                body_height += measure_pill_rows(
                    draw,
                    highlights,
                    chip_font,
                    card_width - inner_padding_x * 2,
                    padding_x=12,
                    height=32,
                    col_gap=8,
                    row_gap=8,
                ) + 14
            caption = method.get("caption", "")
            if caption:
                body_height += 26
                body_height += measure_auto_text_block(
                    draw,
                    caption,
                    card_width - inner_padding_x * 2,
                    line_gap=6,
                    base_font=caption_font,
                    bold_font=caption_bold,
                ) + 12
            card_heights.append(body_height)
    else:
        card_heights = []
        for method in methods:
            body_height = header_height + 18
            for key in field_keys:
                value = method.get(key, "")
                if not value:
                    continue
                body_height += 38
                body_height += measure_auto_text_block(
                    draw,
                    value,
                    card_width - inner_padding_x * 2,
                    line_gap=6,
                    base_font=body_font,
                    bold_font=body_bold,
                ) + field_gap
            card_heights.append(body_height)

    row_heights = []
    for idx in range(0, len(card_heights), columns):
        row_heights.append(max(card_heights[idx:idx + columns]))

    scenario = section["scenario"]
    scenario_card_height = 34
    scenario_card_height += measure_auto_text_block(draw, scenario["question"], CONTENT_WIDTH - 56, line_gap=8, base_font=INTRO_BOLD, bold_font=INTRO_BOLD) + 20
    scenario_card_height += measure_auto_text_block(draw, scenario["setup"], CONTENT_WIDTH - 56, line_gap=8, base_font=BODY_FONT, bold_font=BODY_BOLD) + 22

    materials = scenario.get("materials", [])
    materials_title = scenario.get("materials_title")
    for item in materials:
        scenario_card_height += measure_auto_text_block(draw, item, CONTENT_WIDTH - 82, line_gap=8, base_font=BODY_FONT, bold_font=BODY_BOLD) + 18

    focus = scenario.get("focus")
    if focus:
        scenario_card_height += 20
        scenario_card_height += max(32, measure_auto_text_block(draw, focus, CONTENT_WIDTH - 220, line_gap=8, base_font=BODY_FONT, bold_font=BODY_BOLD)) + 10

    return {
        "variant": variant,
        "columns": columns,
        "col_gap": col_gap,
        "card_width": card_width,
        "method_colors": method_colors,
        "field_keys": field_keys,
        "field_labels": field_labels,
        "row_heights": row_heights,
        "scenario_card_height": scenario_card_height,
        "method_title_font": method_title_font,
        "method_en_font": method_en_font,
        "body_font": body_font,
        "body_bold": body_bold,
        "inner_padding_x": inner_padding_x,
        "field_gap": field_gap,
        "header_height": header_height,
        "center_font": locals().get("center_font"),
        "node_font": locals().get("node_font"),
        "tag_font": locals().get("tag_font"),
        "chip_font": locals().get("chip_font"),
        "caption_font": locals().get("caption_font"),
        "caption_bold": locals().get("caption_bold"),
        "takeaway_font": locals().get("takeaway_font"),
        "takeaway_bold": locals().get("takeaway_bold"),
        "graph_height": locals().get("graph_height"),
        "image_height": locals().get("image_height"),
    }


def draw_case_compare_section(base, draw, section, y):
    title_width = max(620, int(draw.textlength(section["title"], font=SECTION_FONT)) + 40)
    y = draw_section_label(draw, PAGE_MARGIN, y, section["title"], width=title_width) + 28
    layout = get_case_compare_layout(draw, section)
    scenario = section["scenario"]

    scenario_top = y
    scenario_bottom = scenario_top + layout["scenario_card_height"]
    card(base, (PAGE_MARGIN, scenario_top, WIDTH - PAGE_MARGIN, scenario_bottom), "#111C2B", "#273244")

    cursor_y = scenario_top + 26
    cursor_y = draw_auto_text_block(draw, PAGE_MARGIN + 24, cursor_y, scenario["question"], CONTENT_WIDTH - 48, INK, line_gap=8, base_font=INTRO_BOLD, bold_font=INTRO_BOLD, highlight_fill=INK) + 18
    cursor_y = draw_auto_text_block(draw, PAGE_MARGIN + 24, cursor_y, scenario["setup"], CONTENT_WIDTH - 48, TEXT, line_gap=8, base_font=BODY_FONT, bold_font=BODY_BOLD, highlight_fill=TEXT) + 18

    materials = scenario.get("materials", [])
    materials_title = scenario.get("materials_title")
    if materials and materials_title:
        cursor_y = bullet_list(draw, PAGE_MARGIN + 24, cursor_y, materials, CONTENT_WIDTH - 48, dot_color=CASE_GREEN)

    focus = scenario.get("focus")
    if focus:
        focus_y = cursor_y + 4
        focus_label = "分析重点"
        draw.text((PAGE_MARGIN + 24, focus_y), focus_label, font=CAPTION_BOLD, fill=RED)
        focus_x = PAGE_MARGIN + 24 + int(draw.textlength(focus_label, font=CAPTION_BOLD)) + 12
        draw_auto_text_block(draw, focus_x, focus_y, focus, WIDTH - PAGE_MARGIN - focus_x - 24, "#CFE0FF", line_gap=8, base_font=BODY_FONT, bold_font=BODY_BOLD, highlight_fill=INK)

    y = scenario_bottom + 26
    methods_title = section.get("methods_title")
    if methods_title:
        draw.text((PAGE_MARGIN + 4, y), methods_title, font=SECTION_FONT, fill=RED)
        y += get_line_height(draw, SECTION_FONT) + 18

    methods = section["methods"]
    field_label_color = INK
    for idx, method in enumerate(methods):
        row = idx // layout["columns"]
        col = idx % layout["columns"]
        x1 = PAGE_MARGIN + col * (layout["card_width"] + layout["col_gap"])
        y1 = y + sum(layout["row_heights"][:row]) + row * 22
        x2 = x1 + layout["card_width"]
        y2 = y1 + layout["row_heights"][row]
        draw.rectangle((x1, y1, x2, y2), fill="#111C2B", outline="#314055", width=2)

        title_y = y1 + 14
        draw.text((x1 + 18, title_y), method["name"], font=layout["method_title_font"], fill=INK)
        english = method.get("english", "")
        if english:
            english_y = title_y + get_line_height(draw, layout["method_title_font"]) + 8
            draw.text((x1 + 18, english_y), english, font=layout["method_en_font"], fill="#DCE7F5")

        if layout["variant"] == "image_cards":
            accent = layout["method_colors"][idx % len(layout["method_colors"])]
            tag_text = method.get("tag", "")
            if tag_text:
                draw_pill(
                    draw,
                    x2 - 18 - (int(draw.textlength(tag_text, font=layout["tag_font"])) + 24),
                    y1 + 18,
                    tag_text,
                    layout["tag_font"],
                    accent,
                    text_fill=INK,
                    padding_x=12,
                    height=30,
                    radius=12,
                )

            image_top = y1 + layout["header_height"] + 6
            image_box = (x1 + 18, image_top, x2 - 18, image_top + layout["image_height"])
            draw_image_to_box(
                base,
                draw,
                method.get("image"),
                image_box,
                fit=method.get("image_fit", section.get("image_fit", "cover")),
                bg_fill="#0E1622",
                outline="#314055",
            )

            body_y = image_box[3] + 14
            highlights = method.get("highlights", [])
            if highlights:
                body_y = draw_pill_rows(
                    draw,
                    x1 + layout["inner_padding_x"],
                    body_y,
                    highlights,
                    layout["chip_font"],
                    layout["card_width"] - layout["inner_padding_x"] * 2,
                    fill="#1D3A64",
                    text_fill=INK,
                    padding_x=12,
                    height=32,
                    col_gap=8,
                    row_gap=8,
                ) + 14

            caption = method.get("caption", "")
            if caption:
                draw.text((x1 + layout["inner_padding_x"], body_y), "一眼看懂", font=CAPTION_BOLD, fill=field_label_color)
                body_y += get_line_height(draw, CAPTION_BOLD) + 8
                draw_auto_text_block(
                    draw,
                    x1 + layout["inner_padding_x"],
                    body_y,
                    caption,
                    layout["card_width"] - layout["inner_padding_x"] * 2,
                    TEXT,
                    line_gap=6,
                    base_font=layout["caption_font"],
                    bold_font=layout["caption_bold"],
                    highlight_fill=TEXT,
                )
        elif layout["variant"] == "concept_map":
            accent = layout["method_colors"][idx % len(layout["method_colors"])]
            tag_text = method.get("tag", "")
            if tag_text:
                draw_pill(
                    draw,
                    x2 - 18 - (int(draw.textlength(tag_text, font=layout["tag_font"])) + 24),
                    y1 + 18,
                    tag_text,
                    layout["tag_font"],
                    accent,
                    text_fill=INK,
                    padding_x=12,
                    height=30,
                    radius=12,
                )
            graph_top = y1 + layout["header_height"] + 6
            graph_left = x1 + 18
            graph_width = layout["card_width"] - 36
            graph_height = layout["graph_height"]
            center_cx = graph_left + graph_width // 2
            center_cy = graph_top + graph_height // 2

            center_text = method.get("center", "")
            center_padding = 18
            center_height = 44
            center_width = int(draw.textlength(center_text, font=layout["center_font"])) + center_padding * 2
            center_x = center_cx - center_width // 2
            center_y = center_cy - center_height // 2

            nodes = method.get("nodes", [])
            positions = get_concept_node_positions(len(nodes))
            node_boxes = []
            for node_idx, label in enumerate(nodes):
                ratio_x, ratio_y = positions[node_idx % len(positions)]
                pill_w = int(draw.textlength(label, font=layout["node_font"])) + 28
                pill_h = 34
                px = int(graph_left + graph_width * ratio_x - pill_w / 2)
                py = int(graph_top + graph_height * ratio_y - pill_h / 2)
                node_boxes.append((px, py, px + pill_w, py + pill_h, label))

            for px1, py1, px2, py2, _ in node_boxes:
                node_cx = (px1 + px2) // 2
                node_cy = (py1 + py2) // 2
                draw.line((center_cx, center_cy, node_cx, node_cy), fill="#35507A", width=3)

            draw.rounded_rectangle((center_x, center_y, center_x + center_width, center_y + center_height), radius=18, fill=accent, outline="#DCE7F5", width=2)
            center_text_y = center_y + max(0, (center_height - get_line_height(draw, layout["center_font"])) // 2 - 1)
            draw.text((center_x + center_padding, center_text_y), center_text, font=layout["center_font"], fill=INK)

            for px1, py1, px2, py2, label in node_boxes:
                draw.rounded_rectangle((px1, py1, px2, py2), radius=14, fill="#162234", outline="#35507A", width=2)
                text_y = py1 + max(0, (34 - get_line_height(draw, layout["node_font"])) // 2 - 1)
                draw.text((px1 + 14, text_y), label, font=layout["node_font"], fill=TEXT)

            takeaway = method.get("takeaway", "")
            if takeaway:
                body_y = graph_top + graph_height + 10
                draw.text((x1 + layout["inner_padding_x"], body_y), "一眼看懂", font=CAPTION_BOLD, fill=field_label_color)
                body_y += get_line_height(draw, CAPTION_BOLD) + 8
                draw_auto_text_block(
                    draw,
                    x1 + layout["inner_padding_x"],
                    body_y,
                    takeaway,
                    layout["card_width"] - layout["inner_padding_x"] * 2,
                    TEXT,
                    line_gap=6,
                    base_font=layout["takeaway_font"],
                    bold_font=layout["takeaway_bold"],
                    highlight_fill=TEXT,
                )
        else:
            body_y = y1 + layout["header_height"] + 18
            for key in layout["field_keys"]:
                value = method.get(key, "")
                if not value:
                    continue
                draw.text((x1 + layout["inner_padding_x"], body_y), layout["field_labels"][key], font=CAPTION_BOLD, fill=field_label_color)
                body_y += get_line_height(draw, CAPTION_BOLD) + 8
                body_y = draw_auto_text_block(
                    draw,
                    x1 + layout["inner_padding_x"],
                    body_y,
                    value,
                    layout["card_width"] - layout["inner_padding_x"] * 2,
                    TEXT,
                    line_gap=6,
                    base_font=layout["body_font"],
                    bold_font=layout["body_bold"],
                    highlight_fill=TEXT,
                ) + layout["field_gap"]

    method_block_bottom = y + sum(layout["row_heights"]) + max(0, len(layout["row_heights"]) - 1) * 22
    y = method_block_bottom + 24
    note_label = section.get("note_label")
    note_text = section.get("note_text")
    if note_label and note_text:
        note_label_text = note_label.rstrip("：")
        draw.text((PAGE_MARGIN + 6, y), note_label_text, font=CAPTION_BOLD, fill=CASE_GREEN)
        note_x = PAGE_MARGIN + 6 + int(draw.textlength(note_label_text, font=CAPTION_BOLD)) + 12
        note_bottom = draw_auto_text_block(draw, note_x, y, note_text, WIDTH - PAGE_MARGIN - note_x, "#CFE0FF", line_gap=8, base_font=BODY_FONT, bold_font=BODY_BOLD, highlight_fill=INK)
        y = max(note_bottom, y + get_line_height(draw, CAPTION_BOLD)) + 24
    return y + 52

def phase_table_layout(draw, section):
    columns = section.get("columns", ["阶段", "时间", "核心关注"])
    rows = section["rows"]
    col_ratios = section.get("column_widths", [0.31, 0.19, 0.50])
    usable_width = CONTENT_WIDTH - 48
    col_gap = 12
    inner_padding_x = 18
    inner_padding_y = 16
    header_height = 64
    body_font = BODY_FONT
    header_font = BODY_BOLD

    ratio_total = sum(col_ratios)
    raw_widths = [int((usable_width - col_gap * (len(columns) - 1)) * (ratio / ratio_total)) for ratio in col_ratios]
    raw_widths[-1] += usable_width - col_gap * (len(columns) - 1) - sum(raw_widths)

    row_heights = []
    for row in rows:
        cell_heights = []
        for idx, cell in enumerate(row):
            cell_width = raw_widths[idx] - inner_padding_x * 2
            cell_heights.append(measure_auto_text_block(draw, str(cell), cell_width, line_gap=8, base_font=body_font, bold_font=BODY_BOLD))
        row_heights.append(max(cell_heights) + inner_padding_y * 2)

    top_padding = 18
    header_gap = 14
    row_gap = 12
    bottom_padding = 18
    total_height = top_padding + header_height + header_gap + sum(row_heights) + row_gap * max(0, len(row_heights) - 1) + bottom_padding

    return {
        "columns": columns,
        "widths": raw_widths,
        "rows": rows,
        "row_heights": row_heights,
        "col_gap": col_gap,
        "inner_padding_x": inner_padding_x,
        "inner_padding_y": inner_padding_y,
        "header_height": header_height,
        "header_font": header_font,
        "body_font": body_font,
        "top_padding": top_padding,
        "header_gap": header_gap,
        "row_gap": row_gap,
        "bottom_padding": bottom_padding,
        "total_height": total_height,
    }


def draw_phase_table_section(base, draw, section, y):
    title_width = max(520, int(draw.textlength(section["title"], font=SECTION_FONT)) + 40)
    y = draw_section_label(draw, PAGE_MARGIN, y, section["title"], width=title_width) + 28
    layout = phase_table_layout(draw, section)

    card_top = y
    card_left = PAGE_MARGIN
    card_right = WIDTH - PAGE_MARGIN
    card_bottom = card_top + layout["total_height"]
    card(base, (card_left, card_top, card_right, card_bottom), REF_BG, REF_LINE)

    start_x = PAGE_MARGIN + 24
    current_y = card_top + layout["top_padding"]

    current_x = start_x
    for idx, column in enumerate(layout["columns"]):
        col_w = layout["widths"][idx]
        draw.rectangle((current_x, current_y, current_x + col_w, current_y + layout["header_height"]), fill=RED, outline="#314055", width=2)
        draw.text((current_x + layout["inner_padding_x"], current_y + 14), column, font=layout["header_font"], fill=INK)
        current_x += col_w + layout["col_gap"]

    current_y += layout["header_height"] + layout["header_gap"]
    for row_idx, row in enumerate(layout["rows"]):
        row_height = layout["row_heights"][row_idx]
        current_x = start_x
        for col_idx, cell in enumerate(row):
            col_w = layout["widths"][col_idx]
            draw.rectangle((current_x, current_y, current_x + col_w, current_y + row_height), fill="#111C2B", outline="#314055", width=2)
            draw_auto_text_block(
                draw,
                current_x + layout["inner_padding_x"],
                current_y + layout["inner_padding_y"],
                str(cell),
                col_w - layout["inner_padding_x"] * 2,
                TEXT,
                line_gap=8,
                base_font=layout["body_font"],
                bold_font=BODY_BOLD,
                highlight_fill=TEXT,
            )
            current_x += col_w + layout["col_gap"]
        current_y += row_height + layout["row_gap"]

    return card_bottom + 88


def draw_definition_block(base, draw, section, y):
    y = draw_section_label(draw, PAGE_MARGIN, y, section["header_label"], width=430) + 30

    body_x = PAGE_MARGIN + 26
    body_width = CONTENT_WIDTH - 52
    body_height = measure_auto_text_block(draw, section["body"], body_width, line_gap=10, base_font=INTRO_FONT, bold_font=INTRO_BOLD)
    highlight = section.get("highlight", "")
    highlight_height = measure_auto_text_block(draw, highlight, body_width, line_gap=10, base_font=INTRO_BOLD, bold_font=INTRO_BOLD) if highlight else 0

    card_top = y
    body_y = card_top + 34
    cursor_y = body_y + body_height
    if highlight:
        cursor_y += 26
        highlight_y = cursor_y
        cursor_y += highlight_height
    else:
        highlight_y = None
    card_bottom = cursor_y + 34

    card(base, (PAGE_MARGIN, card_top, WIDTH - PAGE_MARGIN, card_bottom), "#111C2B", "#273244")
    draw_auto_text_block(draw, body_x, body_y, section["body"], body_width, TEXT, line_gap=10, base_font=INTRO_FONT, bold_font=INTRO_BOLD, highlight_fill=TEXT)
    if highlight_y is not None:
        draw_auto_text_block(draw, body_x, highlight_y, highlight, body_width, YELLOW, line_gap=10, base_font=INTRO_BOLD, bold_font=INTRO_BOLD, highlight_fill=YELLOW)
    return card_bottom + 88


def get_workflow_layout(draw, section):
    cards = section["cards"]
    count = max(1, len(cards))

    if count <= 4:
        title_size, body_size, gap, inner_padding = 28, 24, 22, 18
    elif count == 5:
        title_size, body_size, gap, inner_padding = 24, 20, 18, 16
    elif count == 6:
        title_size, body_size, gap, inner_padding = 22, 18, 16, 14
    else:
        title_size, body_size, gap, inner_padding = 20, 16, 14, 12

    title_font = load_font(FONT_BOLD, title_size)
    body_font = load_font(FONT_SANS, body_size)
    title_gap = 10 if count <= 5 else 8
    title_line_gap = 6 if count <= 5 else 4
    body_line_gap = 8 if count <= 5 else 6
    card_w = max(120, (CONTENT_WIDTH - gap * (count - 1)) // count)

    card_heights = []
    for item in cards:
        title_height = measure_auto_text_block(draw, item["title"], card_w - inner_padding * 2, line_gap=title_line_gap, base_font=title_font, bold_font=title_font)
        body_height = measure_auto_text_block(draw, item["body"], card_w - inner_padding * 2, line_gap=body_line_gap, base_font=body_font, bold_font=load_font(FONT_BOLD, body_size))
        card_heights.append(inner_padding * 2 + title_height + title_gap + body_height)

    card_h = max(card_heights) if card_heights else 180
    return {
        "count": count,
        "gap": gap,
        "card_w": card_w,
        "card_h": card_h,
        "inner_padding": inner_padding,
        "title_gap": title_gap,
        "title_line_gap": title_line_gap,
        "body_line_gap": body_line_gap,
        "title_font": title_font,
        "body_font": body_font,
    }


def draw_workflow_cards(base, draw, section, y):
    title_width = max(620, int(draw.textlength(section["title"], font=SECTION_FONT)) + 40)
    y = draw_section_label(draw, PAGE_MARGIN, y, section["title"], width=title_width) + 12
    subtitle_bottom = draw_auto_text_block(draw, PAGE_MARGIN + 8, y, section["subtitle"], CONTENT_WIDTH - 16, SUBTEXT, line_gap=8, base_font=SMALL_FONT, bold_font=SMALL_BOLD, highlight_fill=INK)
    start_y = subtitle_bottom + 30

    cards = section["cards"]
    default_colors = ["#0000FF", "#D92D20", "#007000", "#0000FF", "#D92D20", "#007000"]
    colors = section.get("card_colors") or default_colors
    layout = get_workflow_layout(draw, section)

    for idx, item in enumerate(cards):
        x1 = PAGE_MARGIN + idx * (layout["card_w"] + layout["gap"])
        y1 = start_y
        x2 = x1 + layout["card_w"]
        y2 = y1 + layout["card_h"]
        fill_color = colors[idx % len(colors)] if colors else default_colors[idx % len(default_colors)]
        card(base, (x1, y1, x2, y2), fill_color, "#273244")
        title_bottom = draw_auto_text_block(
            draw,
            x1 + layout["inner_padding"],
            y1 + layout["inner_padding"],
            item["title"],
            layout["card_w"] - layout["inner_padding"] * 2,
            INK,
            line_gap=layout["title_line_gap"],
            base_font=layout["title_font"],
            bold_font=layout["title_font"],
            highlight_fill=INK,
        )
        draw_auto_text_block(
            draw,
            x1 + layout["inner_padding"],
            title_bottom + layout["title_gap"],
            item["body"],
            layout["card_w"] - layout["inner_padding"] * 2,
            "#EAF0F7",
            line_gap=layout["body_line_gap"],
            base_font=layout["body_font"],
            bold_font=load_font(FONT_BOLD, layout["body_font"].size),
            highlight_fill=INK,
        )

    return start_y + layout["card_h"] + 64


def draw_cover(base, draw, content, y):
    cover_top = y
    cover_bottom = 690
    card(base, (PAGE_MARGIN, cover_top, WIDTH - PAGE_MARGIN, cover_bottom), "#0B0F16", "#1D2734")
    draw.rectangle((130, 140, 520, 198), fill=RED)
    draw.text((174, 151), content["cover"]["tag"], font=TAG_FONT, fill=INK)
    title_x = 165
    title_y = 248
    title_width = 420
    english_title, chinese_title, fallback_title = split_cover_title(content["cover"]["title"])

    title_bottom = title_y
    if english_title or chinese_title:
        title_cursor_y = title_y
        if english_title:
            en_lines = wrap_words(draw, english_title.upper(), TITLE_EN_FONT, title_width, letter_spacing=6)
            for line in en_lines:
                draw_spaced_text(draw, title_x, title_cursor_y, line, TITLE_EN_FONT, INK, letter_spacing=6)
                title_cursor_y += get_line_height(draw, TITLE_EN_FONT) + 10
            title_cursor_y += 18
            title_bottom = title_cursor_y
        if chinese_title:
            zh_lines = wrap_text(draw, chinese_title, TITLE_ZH_FONT, title_width)
            zh_bottom = title_cursor_y
            for line in zh_lines:
                draw.text((title_x, zh_bottom), line, font=TITLE_ZH_FONT, fill=INK)
                zh_bottom += get_line_height(draw, TITLE_ZH_FONT) + 6
            underline_y = zh_bottom + 8
            underline_width = min(
                title_width - 10,
                int(max(draw.textlength(line, font=TITLE_ZH_FONT) for line in zh_lines)) if zh_lines else 0,
            )
            if underline_width > 0:
                draw.line((title_x, underline_y, title_x + underline_width, underline_y), fill=INK, width=4)
            title_bottom = underline_y
        elif fallback_title:
            draw.text((title_x, title_cursor_y), fallback_title, font=TITLE_FONT, fill=INK)
            title_bottom = title_cursor_y + get_line_height(draw, TITLE_FONT)
    else:
        draw.text((title_x, title_y), content["cover"]["title"], font=TITLE_FONT, fill=INK)
        title_bottom = title_y + get_line_height(draw, TITLE_FONT)
    cover_notes = content["cover"].get("cover_notes", [])
    if isinstance(cover_notes, str):
        cover_notes = [cover_notes]
    notes_y = max(452, title_bottom + 34)
    for idx, note in enumerate(cover_notes):
        notes_y = draw_rich_text_block(
            draw,
            170,
            notes_y,
            note,
            360,
            base_fill=SUBTEXT,
            highlight_fill=INK,
            line_gap=4,
            base_font=CAPTION_FONT,
            bold_font=CAPTION_BOLD,
        )
        if idx < len(cover_notes) - 1:
            notes_y += 10
    draw.rectangle((620, 228, 1320, 442), fill=BLUE)

    definition_bottom = draw_auto_text_block(draw, 648, 252, content["cover"]["definition"], 640, INK, line_gap=8, base_font=INTRO_HIGHLIGHT, bold_font=INTRO_HIGHLIGHT, highlight_fill=INK)
    source_text = content["cover"].get("definition_source")
    if source_text:
        source_y = max(510, definition_bottom + 34)
        draw_auto_text_block(draw, 630, source_y, source_text, 650, "#DCE7F5", line_gap=8, base_font=BODY_FONT, bold_font=BODY_BOLD, highlight_fill=INK)
    return cover_bottom + 114


def draw_references_section(base, draw, references, y):
    if not references:
        return y

    y = draw_section_label(draw, PAGE_MARGIN, y, "资料引用", width=380) + 24
    card_top = y
    body_x = PAGE_MARGIN + 24
    body_width = CONTENT_WIDTH - 48

    card_height = 30
    for idx, ref in enumerate(references):
        title = ref["title"]
        source = ref.get("source", "")
        url = ref.get("url", "")
        card_height += measure_auto_text_block(draw, title, body_width, line_gap=6, base_font=REF_TITLE_FONT, bold_font=REF_TITLE_FONT)
        if source:
            card_height += measure_auto_text_block(draw, source, body_width, line_gap=4, base_font=REF_META_FONT, bold_font=REF_META_BOLD) + 6
        if url:
            card_height += measure_auto_text_block(draw, url, body_width, line_gap=4, base_font=REF_META_FONT, bold_font=REF_META_BOLD) + 8
        if idx < len(references) - 1:
            card_height += 24
    card_height += 20

    card_bottom = card_top + card_height
    card(base, (PAGE_MARGIN, card_top, WIDTH - PAGE_MARGIN, card_bottom), REF_BG, REF_LINE)

    cursor_y = card_top + 24
    for idx, ref in enumerate(references):
        cursor_y = draw_auto_text_block(draw, body_x, cursor_y, ref["title"], body_width, INK, line_gap=6, base_font=REF_TITLE_FONT, bold_font=REF_TITLE_FONT, highlight_fill=INK)
        cursor_y += 6
        source = ref.get("source", "")
        url = ref.get("url", "")
        if source:
            cursor_y = draw_auto_text_block(draw, body_x, cursor_y, source, body_width, SUBTEXT, line_gap=4, base_font=REF_META_FONT, bold_font=REF_META_BOLD, highlight_fill=INK)
            cursor_y += 6
        if url:
            cursor_y = draw_auto_text_block(draw, body_x, cursor_y, url, body_width, "#9CC5FF", line_gap=4, base_font=REF_META_FONT, bold_font=REF_META_BOLD, highlight_fill=INK)
            cursor_y += 8
        if idx < len(references) - 1:
            draw.line((body_x, cursor_y + 4, WIDTH - PAGE_MARGIN - 24, cursor_y + 4), fill=REF_LINE, width=2)
            cursor_y += 24
    return card_bottom + 72


def estimate_bullet_section_height(draw, section):
    y = 56 + 28
    note_label = section.get("note_label")
    note_text = section.get("note_text")
    if note_text and not note_label:
        y += measure_auto_text_block(
            draw,
            note_text,
            CONTENT_WIDTH - 6,
            line_gap=8,
            base_font=BODY_FONT,
            bold_font=BODY_BOLD,
        ) + 30
    for item in section["items"]:
        y += measure_auto_text_block(draw, item, CONTENT_WIDTH - 32, line_gap=8, base_font=BODY_FONT, bold_font=BODY_BOLD) + 18
    if note_label and note_text:
        note_x = PAGE_MARGIN + 6 + int(draw.textlength(note_label, font=BODY_BOLD)) + 12
        note_bottom = measure_auto_text_block(draw, note_text, WIDTH - PAGE_MARGIN - note_x, line_gap=8, base_font=BODY_FONT, bold_font=BODY_BOLD)
        y += max(note_bottom, get_line_height(draw, BODY_BOLD)) + 32
    return y


def estimate_headline_section_height(draw, section):
    entries = section["items"]
    col_gap = 26
    row_gap = 22
    col_width = (CONTENT_WIDTH - 56 - col_gap) // 2
    inner_padding = 22
    title_gap = 10
    body_gap = 8

    item_heights = []
    for entry in entries:
        title, _, body = entry.partition("：")
        body_height = measure_auto_text_block(draw, body or title, col_width - inner_padding * 2, line_gap=body_gap, base_font=BODY_MEDIUM, bold_font=BODY_MEDIUM_BOLD)
        item_heights.append(inner_padding * 2 + get_line_height(draw, BODY_LARGE) + title_gap + body_height)

    row_heights = []
    for idx in range(0, len(item_heights), 2):
        row_heights.append(max(item_heights[idx:idx + 2]))

    card_height = 46
    for row_height in row_heights:
        card_height += row_height + row_gap

    y = 56 + 28 + card_height + 22
    note_label = section.get("note_label")
    note_text = section.get("note_text")
    if note_label and note_text:
        note_x = PAGE_MARGIN + 6 + int(draw.textlength(note_label, font=BODY_BOLD)) + 12
        note_bottom = measure_auto_text_block(draw, note_text, WIDTH - PAGE_MARGIN - note_x, line_gap=8, base_font=BODY_FONT, bold_font=BODY_BOLD)
        y += max(note_bottom, get_line_height(draw, BODY_BOLD)) + 32
    return y


def estimate_text_section_height(draw, section):
    y = 56 + 28 + 64
    body_width = CONTENT_WIDTH - 52
    note_label = section.get("note_label")
    note_text = section.get("note_text")
    if note_label and note_text:
        note_x = PAGE_MARGIN + 26 + int(draw.textlength(note_label, font=BODY_BOLD)) + 12
        note_text_width = WIDTH - PAGE_MARGIN - note_x - 26
        y += max(
            get_line_height(draw, BODY_BOLD),
            measure_auto_text_block(draw, note_text, note_text_width, line_gap=8, base_font=BODY_FONT, bold_font=BODY_BOLD),
        ) + 24
    for idx, paragraph in enumerate(section["paragraphs"]):
        y += measure_auto_text_block(draw, paragraph, body_width, line_gap=10, base_font=INTRO_FONT, bold_font=INTRO_BOLD)
        if idx < len(section["paragraphs"]) - 1:
            y += 22
    return y + 88


def estimate_definition_section_height(draw, section):
    y = 56 + 30
    body_width = CONTENT_WIDTH - 52
    body_height = measure_auto_text_block(draw, section["body"], body_width, line_gap=10, base_font=INTRO_FONT, bold_font=INTRO_BOLD)
    highlight = section.get("highlight", "")
    highlight_height = measure_auto_text_block(draw, highlight, body_width, line_gap=10, base_font=INTRO_BOLD, bold_font=INTRO_BOLD) if highlight else 0

    total = y + 34 + body_height
    if highlight:
        total += 26 + highlight_height
    total += 34
    return total + 88


def estimate_phase_table_section_height(draw, section):
    layout = phase_table_layout(draw, section)
    return 56 + 28 + layout["total_height"] + 88


def estimate_workflow_section_height(draw, section):
    subtitle_height = measure_auto_text_block(draw, section["subtitle"], CONTENT_WIDTH - 16, line_gap=8, base_font=SMALL_FONT, bold_font=SMALL_BOLD)
    layout = get_workflow_layout(draw, section)
    return 56 + 12 + subtitle_height + 30 + layout["card_h"] + 64


def estimate_case_compare_section_height(draw, section):
    layout = get_case_compare_layout(draw, section)
    total = 56 + 28
    total += layout["scenario_card_height"] + 26
    methods_title = section.get("methods_title")
    if methods_title:
        total += measure_auto_text_block(
            draw,
            methods_title,
            CONTENT_WIDTH - 8,
            line_gap=8,
            base_font=SMALL_FONT,
            bold_font=SMALL_BOLD,
        ) + 18
    total += sum(layout["row_heights"]) + max(0, len(layout["row_heights"]) - 1) * 22 + 24
    note_label = section.get("note_label")
    note_text = section.get("note_text")
    if note_label and note_text:
        note_x = PAGE_MARGIN + 6 + int(draw.textlength(note_label, font=BODY_BOLD)) + 12
        total += max(
            get_line_height(draw, BODY_BOLD),
            measure_auto_text_block(draw, note_text, WIDTH - PAGE_MARGIN - note_x, line_gap=8, base_font=BODY_FONT, bold_font=BODY_BOLD),
        ) + 24
    return total + 52


def estimate_references_height(draw, references):
    if not references:
        return 0
    y = 56 + 24 + 30 + 20
    body_width = CONTENT_WIDTH - 48
    for idx, ref in enumerate(references):
        y += measure_auto_text_block(draw, ref["title"], body_width, line_gap=6, base_font=REF_TITLE_FONT, bold_font=REF_TITLE_FONT)
        source = ref.get("source", "")
        url = ref.get("url", "")
        if source:
            y += measure_auto_text_block(draw, source, body_width, line_gap=4, base_font=REF_META_FONT, bold_font=REF_META_BOLD) + 6
        if url:
            y += measure_auto_text_block(draw, url, body_width, line_gap=4, base_font=REF_META_FONT, bold_font=REF_META_BOLD) + 8
        if idx < len(references) - 1:
            y += 24
    return y + 72


def estimate_section_height(draw, section):
    section_type = section["type"]
    if section_type == "definition":
        return estimate_definition_section_height(draw, section)
    if section_type == "workflow":
        return estimate_workflow_section_height(draw, section)
    if section_type == "case_compare":
        return estimate_case_compare_section_height(draw, section)
    if section_type == "text_block":
        return estimate_text_section_height(draw, section)
    if section_type == "phase_table":
        return estimate_phase_table_section_height(draw, section)
    if section_type == "bullet_list":
        if section.get("variant") == "headline_list":
            return estimate_headline_section_height(draw, section)
        return estimate_bullet_section_height(draw, section)
    raise KeyError(f"Unsupported section type: {section_type}")


def estimate_total_height(draw, content):
    y = 110
    y += 690 + 114
    sections = content["sections"]
    for idx, section in enumerate(sections):
        y += estimate_section_height(draw, section)
        if idx < len(sections) - 1:
            y += 18
    references = content.get("references", [])
    if references:
        y += 24
        y += estimate_references_height(draw, references)
    return max(y + 60, 1200)


def draw_section(base, draw, section, y):
    section_type = section["type"]
    if section_type == "definition":
        return draw_definition_block(base, draw, section, y)
    if section_type == "workflow":
        return draw_workflow_cards(base, draw, section, y)
    if section_type == "case_compare":
        return draw_case_compare_section(base, draw, section, y)
    if section_type == "text_block":
        return draw_text_section(base, draw, section, y)
    if section_type == "phase_table":
        return draw_phase_table_section(base, draw, section, y)
    if section_type == "bullet_list":
        if section.get("variant") == "headline_list":
            return draw_headline_bullet_section(base, draw, PAGE_MARGIN, y, section)
        return draw_bullet_section(draw, PAGE_MARGIN, y, section)
    raise KeyError(f"Unsupported section type: {section_type}")


def main():
    global CURRENT_CONTENT_DIR
    content_path = resolve_input_path()
    CURRENT_CONTENT_DIR = content_path.parent
    out_path = content_path.with_suffix(".png")
    content = json.loads(content_path.read_text(encoding="utf-8-sig"))
    sections = content["sections"]
    references = content.get("references", [])

    measure_image = Image.new("RGBA", (WIDTH, 10), BG)
    measure_draw = ImageDraw.Draw(measure_image)
    target_height = max(MIN_HEIGHT, estimate_total_height(measure_draw, content))

    base = Image.new("RGBA", (WIDTH, target_height), BG)
    draw = ImageDraw.Draw(base)

    draw.rectangle((0, 0, WIDTH, target_height), fill=BG)
    draw.rectangle((0, 0, WIDTH, 220), fill="#090C12")

    y = 110
    y = draw_cover(base, draw, content, y)
    for idx, section in enumerate(sections):
        y = draw_section(base, draw, section, y)
        if idx < len(sections) - 1:
            y += 18

    if references:
        y += 24
        y = draw_references_section(base, draw, references, y)

    crop_bottom = min(max(y + 60, 1200), target_height)
    final_image = base.crop((0, 0, WIDTH, crop_bottom)).convert("RGB")
    final_image.save(out_path, quality=95)
    print(out_path)


if __name__ == "__main__":
    main()

