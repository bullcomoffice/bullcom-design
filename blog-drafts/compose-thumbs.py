# -*- coding: utf-8 -*-
"""生成画像に「バッジ + タイトル + ロゴ」を合成してブログサムネにする（bullcom.net の様式を踏襲）"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os, re, glob, io

SRC_DIR = r"D:/Data/Projects/Next/bullcom-design/blog-drafts/thumbs"
OUT_DIR = r"D:/Data/Projects/Next/bullcom-design/blog-drafts/thumbs-final"
LOGO = r"D:/Data/Dropbox/AI/Claude/code/design/logomoji-3d-pink.png"
BOLD = "C:/Windows/Fonts/YuGothB.ttc"
W, H = 1280, 720

# サムネに載せる短縮タイトル（記事タイトルは長いので表示用に圧縮）
TITLES = {
  "01": ["余白は削らないほうが", "いい理由"],
  "02": ["ブログには何を", "書けばいいのか"],
  "03": ["バックアップは何を", "どこまで取るか"],
  "04": ["あとからページを", "追加できる？"],
  "05": ["「こんな感じが好き」を", "どう伝えるか"],
  "06": ["サイトが表示されない", "とき確認する順番"],
  "07": ["アドレスバーの鍵マーク", "は何をしている？"],
  "08": ["ホームページ制作の費用は", "何で決まる？"],
  "09": ["「おしゃれ」より", "「伝わる」サイト"],
  "10": ["制作会社と連絡が", "取れなくなったとき"],
  "11": ["なぜNext.jsで", "作るのか"],
  "12": ["「丸投げ」でも", "大丈夫？"],
  "13": ["「写真がない」と", "言われたときに"],
  "14": ["「更新できないまま", "3年」を防ぐには"],
  "15": ["WordPressで", "作らない理由"],
  "16": ["依頼する前に", "決めておく3つのこと"],
  "17": ["ファーストビューの", "決め方"],
  "18": ["公開後に必要になる", "作業の一覧"],
  "19": ["静的サイトが", "改ざんされにくい理由"],
  "20": ["相見積もりで", "金額以外に見るところ"],
  "21": ["ロゴがないまま", "サイトを作ると"],
  "22": ["問い合わせが来ないとき", "見直す3つの場所"],
  "23": ["スマホで崩れる", "サイトとの違い"],
  "24": ["「誰に、何を伝えるか」", "を先に決める"],
  "25": ["色は3色までに", "まとめると失敗しない"],
  "26": ["ドメインとサーバー", "費用の中身"],
  "27": ["サイトが重い原因は", "画像にある"],
  "28": ["PHPに重大な脆弱性", "WordPressは要確認"],
  "29": ["PHP 8.2のサポートが", "12月31日で終了"],
  "30": ["LPが3万円でできる理由", "頼めないこと"],
  "31": ["神戸・明石で", "地元の会社を選ぶ意味"],
  "32": ["Googleマップに", "出るお店・出ないお店"],
  "33": ["原稿が書けなくても", "大丈夫？"],
  "34": ["リニューアルは", "作り直す？直す？"],
  "35": ["WordPressから", "何が引き継げるか"],
  "36": ["WordPressの更新を", "止めると何が起きる"],
  "37": ["ホームページが", "乗っ取られる入り口"],
  "38": ["初めてのホームページは", "何ページ必要か"],
  "39": ["画面いっぱいの写真の", "トップページ"],
  "40": ["小さな会社の", "ブランドコンセプト"],
  "41": ["LPとホームページ", "最初に作るなら？"],
  "42": ["「公開しました」の", "お知らせの書き方"],
}

logo_src = Image.open(LOGO).convert("RGBA")

def compose(n):
    im = Image.open(os.path.join(SRC_DIR, f"thumb-{n}.jpg")).convert("RGB")
    # 16:9 にカバー配置
    scale = max(W / im.width, H / im.height)
    im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    im = im.crop(((im.width - W) // 2, (im.height - H) // 2,
                  (im.width - W) // 2 + W, (im.height - H) // 2 + H))

    # 左側を白でフェード（文字を確実に読ませる）
    veil = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(veil)
    for x in range(W):
        a = max(0, int(242 * (1 - x / (W * 0.66))))
        d.line([(x, 0), (x, H)], fill=a)
    im = Image.composite(Image.new("RGB", (W, H), (255, 253, 251)), im, veil)

    draw = ImageDraw.Draw(im)

    # 左上バッジ（ピンク→紫のピル）
    f_badge = ImageFont.truetype(BOLD, 25)
    label = "BULLCOM design Blog"
    tw = draw.textlength(label, font=f_badge)
    bx, by, bh = 56, 48, 52
    badge = Image.new("RGBA", (int(tw) + 52, bh), (0, 0, 0, 0))
    bd = ImageDraw.Draw(badge)
    for x in range(badge.width):  # 横グラデーション
        t = x / badge.width
        r = int(240 + (160 - 240) * t); g = int(80 + (107 - 80) * t); b = int(158 + (255 - 158) * t)
        bd.line([(x, 0), (x, bh)], fill=(r, g, b, 255))
    mask = Image.new("L", badge.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, badge.width - 1, bh - 1], radius=bh // 2, fill=255)
    im.paste(badge, (bx, by), mask)
    draw.text((bx + 26, by + 12), label, font=f_badge, fill=(255, 255, 255))

    # タイトル（左に縦のアクセントバー＋濃色テキスト）
    lines = TITLES[n]
    f_size = 62 if max(len(l) for l in lines) <= 12 else 54
    f_title = ImageFont.truetype(BOLD, f_size)
    line_h = f_size + 26
    top = by + bh + 46
    bar_h = line_h * len(lines) - 20
    # 縦バー（ピンク→紫のグラデ）
    bar = Image.new("RGB", (7, bar_h))
    bdr = ImageDraw.Draw(bar)
    for y in range(bar_h):
        t = y / bar_h
        bdr.line([(0, y), (7, y)], fill=(int(240 + (160-240)*t), int(80 + (107-80)*t), int(158 + (255-158)*t)))
    im.paste(bar, (bx, top + 8))

    for i, line in enumerate(lines):
        draw.text((bx + 30, top + i * line_h), line, font=f_title, fill=(36, 34, 58))

    # 右下ロゴ（下地は敷かず、やわらかい影だけで背景から浮かせる）
    lw = 290
    logo = logo_src.resize((lw, round(logo_src.height * lw / logo_src.width)), Image.LANCZOS)
    px, py = W - logo.width - 54, H - logo.height - 44
    shadow = Image.new("RGBA", (logo.width + 40, logo.height + 40), (0, 0, 0, 0))
    shadow.paste((255, 255, 255, 150), (20, 20), logo.split()[3])
    shadow = shadow.filter(ImageFilter.GaussianBlur(12))
    im.paste(shadow, (px - 20, py - 20), shadow)
    im.paste(logo, (px, py), logo)

    os.makedirs(OUT_DIR, exist_ok=True)
    out = os.path.join(OUT_DIR, f"thumb-{n}.jpg")
    im.save(out, "JPEG", quality=88, optimize=True)
    return out, os.path.getsize(out) / 1024

total = 0
import sys
for n in (sys.argv[1:] or sorted(TITLES)):
    out, kb = compose(n)
    total += kb
    print(f"{os.path.basename(out)}  {kb:.0f}KB")
print(f"--- total {total/1024:.1f}MB")
