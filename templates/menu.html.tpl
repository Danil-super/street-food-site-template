<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#221611"><title>Меню · {{brand}}</title><link rel="icon" href="icon.svg" type="image/svg+xml"><link rel="stylesheet" href="styles.css"></head><body class="menu-page"><a class="skip" href="#main">К содержанию</a>
<header>
<div class="brief">Неофициальная демонстрация</div>
<div class="bar wrap"><a class="brand" href="index.html"><span class="mark" aria-hidden="true"></span><span class="brand-name">{{brand}}</span></a>
<nav class="nav" aria-label="Основное меню"><a href="index.html">Главная</a><a href="menu.html" aria-current="page">Меню</a><a href="about.html">О нас</a><a href="contacts.html">Контакты</a></nav>
<div class="topcta"><a class="btn ghost" href="contacts.html">Как найти</a></div></div></header>
<main id="main">
<section class="shell-title">
<div class="wrap"><h1>Меню</h1><p class="lead">{{menuLead}}</p></div></section>
<div class="light">
<section class="filterbox" aria-label="Фильтры меню" hidden>
<div class="wrap">
<div class="filter-head">

<div class="finder">
    <label class="finder-label" for="search">Поиск по названию или составу</label>
    <svg class="finder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="10.75" cy="10.75" r="5.75"/><path d="m15 15 4 4" stroke-linecap="round"/></svg>
    <input type="search" placeholder="Блюдо или ингредиент" id="search" autocomplete="off" enterkeyhint="search">
    <button class="reset" type="button" aria-label="Сбросить поиск и категории" title="Сбросить поиск и категории" hidden>
       <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17" stroke-linecap="round"/></svg>
    </button>
  </div>
</div>
<div class="filters" role="group" aria-label="Категории меню"><button type="button" aria-pressed="true" data-index="all">Все</button>{{filters}}</div>
<div class="filter-meta"><p class="results" role="status" id="count"></p><p class="photo-note">Фото иллюстративные</p></div></div></section>
<div class="wrap catalog">{{groups}}<p class="tagline" id="no-results" hidden>Ничего не найдено. Попробуйте другое слово или сбросьте фильтры.</p><p class="menu-note">{{menuNote}}</p>
<div class="buttons">{{priceButton}}<a class="btn ghost" href="contacts.html">Как найти</a></div></div></div></main>
<footer class="f-foot">
<div class="wrap footbar">
<div><strong>{{brand}}</strong><br><span class="muted">Демо не принимает заказы и оплату.</span></div>
<div class="footlinks"><a href="menu.html">Меню</a><a href="contacts.html">Контакты</a>{{mapLink}}</div></div></footer>
<script src="menu.js" defer></script></body></html>