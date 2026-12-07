# Перенаправление ublufa.ru

GitHub Pages: ветка `main`, корень, домен `ublufa.ru`.

Страница перенаправляет на `https://highlights.ublufa.ru/` через `location.replace`, сохраняя путь, параметры и hash-маршрут. Старые ссылки на матчи и профили продолжают открываться. `www.ublufa.ru` обслуживается как альтернативное имя GitHub Pages.

Это перенаправление в браузере, а не HTTP 301. Без JavaScript доступен переход на главную через meta refresh и обычную ссылку. HTTPS обеспечивает GitHub Pages.

Проверка сохранения маршрутов: `node --test redirect.test.cjs`.
