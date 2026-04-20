import argparse
import os
import sys
from typing import Dict

import numpy as np
from PIL import Image


CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))
sys.path = [path for path in sys.path if os.path.abspath(path or ".") != CURRENT_DIR]

from wordcloud import WordCloud


FONT_PATH = "msyh.ttc"
WIDTH, HEIGHT = 2000, 1600
WORD_MARGIN = 4
MAX_FONT_SIZE = 88
MIN_FONT_SIZE = 8
RELATIVE_SCALING = 0.12
PREFER_HORIZONTAL = 0.98
WEIGHT_POWER = 0.55


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Generate a transparent PNG word cloud from a mask image and weighted terms.")
    parser.add_argument("--mask", required=True, help="Path to the mask PNG.")
    parser.add_argument("--terms", required=True, help="Path to the weighted terms txt file.")
    parser.add_argument("--output", help="Path to the output PNG. Defaults to <terms stem>_wordcloud.png.")
    parser.add_argument("--width", type=int, default=WIDTH, help="Canvas width passed to wordcloud.")
    parser.add_argument("--height", type=int, default=HEIGHT, help="Canvas height passed to wordcloud.")
    parser.add_argument("--margin", type=int, default=WORD_MARGIN, help="Word spacing in pixels.")
    parser.add_argument("--max-font-size", type=int, default=MAX_FONT_SIZE, help="Maximum font size.")
    parser.add_argument("--min-font-size", type=int, default=MIN_FONT_SIZE, help="Minimum font size.")
    parser.add_argument("--relative-scaling", type=float, default=RELATIVE_SCALING, help="Relative scaling passed to wordcloud.")
    parser.add_argument("--prefer-horizontal", type=float, default=PREFER_HORIZONTAL, help="Horizontal placement preference.")
    parser.add_argument("--weight-power", type=float, default=WEIGHT_POWER, help="Power transform applied to weights to compress large-word dominance.")
    return parser.parse_args()


def load_mask(mask_path: str) -> np.ndarray:
    img = Image.open(mask_path).convert("RGBA")
    alpha = np.array(img.getchannel("A"))

    if np.any(alpha < 250):
        return np.where(alpha > 0, 0, 255).astype(np.uint8)

    rgb = np.array(img.convert("RGB"))
    luminance = rgb.mean(axis=2)
    return np.where(luminance < 250, 0, 255).astype(np.uint8)


def load_term_weights(terms_path: str) -> Dict[str, float]:
    term_weights: Dict[str, float] = {}

    with open(terms_path, "r", encoding="utf-8-sig") as f:
        for raw_line in f:
            line = raw_line.strip()
            if not line or line.startswith("#"):
                continue

            parts = line.rsplit(maxsplit=1)
            if len(parts) != 2:
                continue

            term, weight_text = parts
            try:
                term_weights[term] = float(weight_text)
            except ValueError:
                continue

    if not term_weights:
        raise ValueError(f"No valid weighted terms found in {terms_path}")

    return term_weights


def transform_term_weights(term_weights: Dict[str, float], weight_power: float) -> Dict[str, float]:
    if weight_power <= 0:
        return term_weights

    return {
        term: weight ** weight_power
        for term, weight in term_weights.items()
    }


def build_output_path(terms_path: str, output_path: str | None) -> str:
    if output_path:
        return output_path

    terms_dir = os.path.dirname(os.path.abspath(terms_path))
    terms_stem = os.path.splitext(os.path.basename(terms_path))[0]
    return os.path.join(terms_dir, f"{terms_stem}_wordcloud.png")


def generate_wordcloud(
    term_weights: Dict[str, float],
    mask_path: str,
    output_path: str,
    width: int,
    height: int,
    margin: int,
    max_font_size: int,
    min_font_size: int,
    relative_scaling: float,
    prefer_horizontal: float,
) -> None:
    wc = WordCloud(
        font_path=FONT_PATH,
        background_color=None,
        mask=load_mask(mask_path),
        mode="RGBA",
        width=width,
        height=height,
        colormap="PuBu_r",
        max_words=500,
        relative_scaling=relative_scaling,
        prefer_horizontal=prefer_horizontal,
        random_state=42,
        collocations=False,
        margin=margin,
        max_font_size=max_font_size,
        min_font_size=min_font_size,
    ).generate_from_frequencies(term_weights)

    wc.to_file(output_path)


def main() -> None:
    args = parse_args()
    output_path = build_output_path(args.terms, args.output)
    raw_term_weights = load_term_weights(args.terms)
    term_weights = transform_term_weights(raw_term_weights, args.weight_power)
    generate_wordcloud(
        term_weights,
        args.mask,
        output_path,
        args.width,
        args.height,
        args.margin,
        args.max_font_size,
        args.min_font_size,
        args.relative_scaling,
        args.prefer_horizontal,
    )

    print(f"Saved word cloud to: {output_path}")
    print("Top terms:", ", ".join(list(raw_term_weights.keys())[:12]))


if __name__ == "__main__":
    main()
