# VALIEV на GitHub Pages

## Публикация

1. Распакуй архив. Папка `site` содержит файлы для публикации.
2. В репозитории `ruslanwaliev/vali-ev` открой **Add file → Upload files** и перетащи **содержимое** папки `site` в корень репозитория. В списке загрузки должны быть `index.html`, папки `ru`, `en`, `assets` и `atlas`. Существующий `CNAME` оставь в корне.
3. Нажми **Commit changes** в ветку `main`. Если GitHub предлагает отдельную ветку, создай pull request и объедини его с `main`.
4. В **Settings → Pages** выбери **Deploy from a branch**, затем `main` и `/(root)`. Там же проверь, что в **Custom domain** указан `vali-ev.com`.
5. Когда завершится публикация, открой `https://vali-ev.com` и проверь переходы из «Контура» в бензиновый и EV-атласы на обоих языках.

## Где что лежит

| Путь в репозитории | Назначение |
| --- | --- |
| `index.html` | Выбор языка по сохранённой настройке или языку браузера |
| `ru/index.html`, `en/index.html` | Главные страницы и галерея |
| `ru/career/index.html`, `en/career/index.html` | Карьера |
| `ru/projects/index.html`, `en/projects/index.html` | Список проектов |
| `ru/projects/kontur/index.html`, `en/projects/kontur/index.html` | Выбор типа автомобиля |
| `atlas/` | Бензиновый и EV-атласы |
| `assets/` | Общие стили, настройки галереи и скрипт переключателя |

## Как добавить фото

Загрузи фотографию в `assets/photos/`, например `assets/photos/garage.webp`. В файле `assets/photos.js` добавь объект в список. Первое фото станет обложкой, остальные появятся в галерее под ней.

```js
window.valievPhotos = [
  {
    src: "photos/garage.webp",
    altRu: "Диагностическое оборудование на верстаке",
    altEn: "Diagnostic equipment on a workbench",
    captionRu: "Рабочий стол",
    captionEn: "Workbench"
  }
];
```

Подписи под фото можно опустить. Тексты страниц редактируются в соответствующих `index.html`. Ссылки из русской и английской страницы «Контура» уже передают атласам `?lang=ru` и `?lang=en`.
