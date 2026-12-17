"""Создать статические страницы без сторонних библиотек."""
from pathlib import Path
from html import escape
from urllib.parse import urlsplit
import json
import re

base = Path(__file__).resolve().parent
site = base / "docs"
def read(name):
    return json.loads((base / name).read_text(encoding="utf-8"))

def photo(path):
    if not re.fullmatch(r"[a-zA-Z0-9_/-]+\.(?:webp|png|jpe?g|avif)", path) or path.startswith("/") or not (site/path).is_file():
        raise ValueError(f"Проверьте файл фотографии в docs/: {path}")
    return path

def link(url, label, style=""):
    if not url:
        return ""
    if not url.startswith("https://") or not urlsplit(url).hostname:
        raise ValueError("Укажите ссылку https:// или оставьте поле пустым")
    return f'<a class="{style}" href="{escape(url)}">{escape(label)}</a>'

venue = read("venue.json")
menu = read("menu.json")
photo(venue["heroPhoto"])
values = {k:escape(v) for k,v in venue.items()}
values["mapLink"] = link(venue["mapUrl"],"На карте")
values["priceButton"] = link(venue["priceUrl"],"Источник цен","btn ink")
for key, button in [
    ("mapButton",link(venue["mapUrl"],"Открыть карту","btn ink")),
    ("socialButton",link(venue["socialUrl"],venue["socialLabel"],"btn ghost"))
]:
    values[key] = f'<div class="buttons">{button}</div>' if button else ""

groups, filters, featured, ids = [], [], [], set()
for i, category in enumerate(menu):
    key, title = category["id"], escape(category["title"])
    if not re.fullmatch("[a-z][a-z0-9_-]*",key) or key in ids or not category["items"]:
        raise ValueError("Нужны уникальные латинские id и непустые категории: " + key)
    ids.add(key)
    filters.append(f'<button type="button" aria-pressed="false" data-index="{i}">{title}</button>')
    cards = []
    for item in category["items"]:
        name, desc = escape(item["name"]), escape(item["description"])
        sizes = item["sizes"]
        if not sizes or any(type(s["price"]) is not int or s["price"] < 0 or not s["weight"].strip() for s in sizes):
            raise ValueError("Проверьте варианты и цены: " + name)
        image = photo(item["photo"])
        figure = f'<figure class="dish-photo"><img src="{image}" width="264" height="263" alt="" loading="lazy" decoding="async"></figure>'
        body = f'{figure}<div class="dish-body"><h3>{name}</h3><p>{desc}</p>'
        if item.get("featured"):
            prices = [s["price"] for s in sizes]
            amount = ("от " if len(set(prices)) > 1 else "") + str(min(prices)) + " ₽"
            featured.append(f'<article class="tile">{body}<strong class="amount">{amount}</strong><a class="btn ghost" href="menu.html#{key}">Смотреть в меню ↗</a></div></article>')
        if len(sizes) == 1:
            control = f'<span class="flag">{escape(sizes[0]["weight"])}</span>'
        else:
            options = "".join(f'<option value="{s["price"]}" data-quantity="{escape(s.get("detail",""))}">{escape(s["weight"])}</option>' for s in sizes)
            control = f'<label class="thumb"><span class="weight-label">Порция</span><select data-size aria-label="{name}: размер">{options}</select></label>'
        cards.append(f'<article class="card" data-dish>{body}<div class="dish-controls">{control}<output class="amount" aria-live="polite" aria-label="Цена">{sizes[0]["price"]} ₽</output></div></div></article>')
    groups.append(f'<section class="group" id="{key}" data-group="{i}"><h2>{title}</h2><div class="cards">{"".join(cards)}</div></section>')
if not featured or len(featured)>3:
    raise ValueError("Укажите featured: true для 1–3 блюд на главной")
values.update(groups="\n".join(groups), filters="".join(filters), featured="\n".join(featured))
for name in ["index","menu","about","contacts"]:
    source = (base/"templates"/(name+".html.tpl")).read_text(encoding="utf-8")
    page = re.sub(r"{{(\w+)}}",lambda m:values[m[1]],source)
    (site/(name+".html")).write_text(page, encoding="utf-8")
print("Сайт готов: docs/index.html")
