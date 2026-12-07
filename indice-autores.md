---
layout: default
title: Índice de autores
permalink: /indice-autores.html
---
{% assign autores = '' | split: ',' %}
{% for f in site.fichas %}
  {% assign prefijo = f.ancla | slice: 0, 6 %}
  {% if prefijo == 'autor-' %}{% assign autores = autores | push: f %}{% endif %}
{% endfor %}
{% assign grupos = autores | group_by: 'grupo' | sort: 'name' %}
<h2>Índice alfabético de autores</h2>
<p>{{ autores.size }} fichas de autores</p>
<nav class="catalog-letters" aria-label="Letras del índice de autores">
{% for g in grupos %}<a href="#autores-{{ g.name | escape }}">{{ g.name | escape }}</a>{% endfor %}
</nav>
{% for g in grupos %}
<section class="catalog-group" id="autores-{{ g.name | escape }}">
<h2>{{ g.name | escape }}</h2>
<div class="catalog-grid">
{% assign fichas = g.items | sort_natural: 'title' %}
{% for f in fichas %}
<article class="catalog-item"><a href="{{ f.grupo | append: '.html' | relative_url }}#{{ f.ancla | escape }}">{{ f.title | escape }}</a></article>
{% endfor %}
</div>
</section>
{% endfor %}
<p><a href="{{ '/' | relative_url }}">Volver al índice principal</a></p>
