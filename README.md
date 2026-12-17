# Ijevan Resort — Hospitality OS

Единая система для **отеля, коттеджей и ресторана**: публичный сайт с бронями, админ-панель, POS/касса, KDS для кухни, QR-меню, склад с техкартами, отчёты, онлайн-оплата и **Android-приложение для официантов**.

> **Сайт программы:** https://chesbenn.github.io/hospitality/ *(если GitHub Pages ещё не включён — включите в Settings → Pages: Branch `main`, folder `/ (root)`)*

Версия: **1.0.2** · Платформа: Ubuntu 22.04/24.04 (Python 3.8+, без pip-зависимостей) + Android 7.0+

![Публичный сайт Ijevan Resort](images/site-public.webp)
![Дашборд руководителя](images/admin-dashboard.webp)

## Скачать

| Что | Файл | Размер | Требования |
|---|---|---|---|
| 🐧 **Ubuntu · портативно** (рекомендуется) | [`downloads/ijevan-resort-1.0.2-ubuntu.tar.gz`](downloads/ijevan-resort-1.0.2-ubuntu.tar.gz) | 6.8 МБ | Python 3.8+, без sudo |
| 📦 **Ubuntu · .deb** (systemd) | [`downloads/ijevan-resort_1.0.2_all.deb`](downloads/ijevan-resort_1.0.2_all.deb) | 6.8 МБ | sudo |
| 📱 **Android · официант/касса** | [`downloads/IjevanWaiter.apk`](downloads/IjevanWaiter.apk) | 49 КБ | Android 7.0+ |

Прямые ссылки для скачивания через `curl`:
```bash
# Ubuntu портативно
curl -L -o ~/Downloads/ijevan-resort-1.0.2-ubuntu.tar.gz \
  https://github.com/chesbenn/hospitality/raw/main/downloads/ijevan-resort-1.0.2-ubuntu.tar.gz

# Ubuntu .deb
curl -L -o ~/Downloads/ijevan-resort_1.0.2_all.deb \
  https://github.com/chesbenn/hospitality/raw/main/downloads/ijevan-resort_1.0.2_all.deb

# Android APK
curl -L -o ~/Downloads/IjevanWaiter.apk \
  https://github.com/chesbenn/hospitality/raw/main/downloads/IjevanWaiter.apk
```

Контрольные суммы SHA-256:
```text
7aafdf0b0e20dbbf8a14a91f3ac30d19c19974961f7c9beaf1776c250a2e4d64  ijevan-resort-1.0.2-ubuntu.tar.gz
16ba19356ce68b3d8695a583d58ca1db7671a33ea9fecf16e303f12d08ed8714  ijevan-resort_1.0.2_all.deb
3247f8d258573321b065069027896bb961307b1eb96534a92f7c00c8ad7a7809  IjevanWaiter.apk
```

## Возможности

- **Публичный сайт отеля:** номера и коттеджи с фото, цены в драмах, доступность по датам, доп. услуги, отзывы, промокоды, онлайн-оплата и заявки на ресепшен.
- **Два рабочих пространства:** отдельные страницы **«Отель»** и **«Ресторан»** со своими KPI, быстрыми переходами, складом и настройками.
- **Касса / POS / KDS:** заказ в один клик, столы, официанты, кухня и бар, QR-меню для гостей, чеки и Z-отчёт. Работает на планшете и телефоне.
- **Склад ↔ касса:** склады ресторана и отеля отдельно; приход, поставщики, счета, сроки годности, списание, инвентаризация. Техкарты блюд автоматически списывают ингредиенты при оплате заказа; расходники отеля списываются при заселении.
- **Брони и шахматка:** календарь загрузки номеров и столиков, заезд/выезд, уборка, доп. услуги.
- **Финансы:** выручка по дням, способам оплаты, категориям и номерам; себестоимость списаний, прибыль и рентабельность, Z-отчёт, табель сотрудников, журнал действий.
- **Платежи:** POS-терминалы, Stripe Checkout, армянские провайдеры Idram, Telcell, ArCa, Ameriabank vPOS, FastShift, ACBA. Оплата засчитывается только после подтверждённого вебхука.
- **Роли:** администратор, менеджер, кассир, официант. Вход официанта/кассира автоматически открывает смену, выход — закрывает.
- **White-label:** название, подзаголовок, логотип и публичный домен меняются в настройках.
- **Mobile-first:** админка без горизонтальной прокрутки, отдельное меню и графики на телефоне.

![Касса и POS](images/admin-pos.webp)
![Склад и техкарты](images/admin-warehouse.webp)

## Установка на Ubuntu

### Вариант 1 — портативно (без sudo, рекомендуется)
Папку с программой потом можно свободно перемещать в другое место вместе с данными `data/`.

```bash
mkdir -p ~/IjevanResort
tar xzf ~/Downloads/ijevan-resort-1.0.2-ubuntu.tar.gz -C ~/IjevanResort
bash ~/IjevanResort/install.sh
bash ~/IjevanResort/start.sh
```

Открыть:
- Сайт: `http://127.0.0.1:8080/`
- Админка: `http://127.0.0.1:8081/`
- Если браузер не открылся: `xdg-open http://127.0.0.1:8081/`

Управление:
```bash
bash ~/IjevanResort/start.sh          # запустить (--no-browser — без браузера)
bash ~/IjevanResort/stop.sh           # остановить
bash ~/IjevanResort/status.sh         # проверить статус
bash ~/IjevanResort/uninstall.sh      # убрать ярлыки (данные остаются)
bash ~/IjevanResort/uninstall.sh --purge  # удалить полностью с данными
```

Перенос в другое место:
```bash
bash ~/IjevanResort/stop.sh
mv ~/IjevanResort ~/Documents/IjevanResort
bash ~/Documents/IjevanResort/start.sh
```
Ярлык в меню и команда `~/.local/bin/ijevan-resort` обновятся автоматически.

### Вариант 2 — системный .deb (systemd, автозапуск)
```bash
sudo apt install ~/Downloads/ijevan-resort_1.0.2_all.deb
sudo systemctl status ijevan-resort
```
- Данные: `/var/lib/ijevan-resort/aurora.db`
- Код: `/opt/ijevan-resort/`
- Управление: `sudo systemctl restart|stop|status ijevan-resort`
- Удаление: `sudo apt remove ijevan-resort` (`purge` удалит данные)

### Если на Ubuntu минимальный набор без Python
```bash
sudo apt update
sudo apt install -y python3
```

## Доступ с телефона и других устройств в сети

Узнайте IP компьютера:
```bash
hostname -I
```
Например, при IP `192.168.1.50`:
- сайт: `http://192.168.1.50:8080/`
- админка: `http://192.168.1.50:8081/`

Если включён firewall:
```bash
sudo ufw allow 8080/tcp
sudo ufw allow 8081/tcp
```

## Android-приложение для официантов и кассы

1. Скачайте [`downloads/IjevanWaiter.apk`](downloads/IjevanWaiter.apk) и установите на телефон (разрешите установку из неизвестных источников).
2. Запустите **Ijevan Waiter**. По умолчанию указан пример адреса `http://192.168.1.100:8081/admin`.
3. **Долгое нажатие на экран** → введите адрес вашего сервера `http://<IP-ПК>:8081/admin` → «Сохранить».
4. Войдите как `waiter / waiter123` (официант) или `cashier / cashier123` (касса). Вход начинает смену, выход — подтверждение окончания смены.
5. Телефон и ПК должны быть в одной Wi‑Fi сети, порт 8081 открыт.

APK подписан debug-ключом для внутреннего использования и установки вне Google Play. Для публикации в Play Store пересоберите приложение с release-ключом.

<p align="center">
  <img src="images/waiter-01_login.webp" width="150" alt="Вход">
  <img src="images/waiter-02_pos.webp" width="150" alt="POS">
  <img src="images/waiter-03_kds.webp" width="150" alt="KDS">
  <img src="images/waiter-04_tables.webp" width="150" alt="Столы">
  <img src="images/waiter-05_order_cart.webp" width="150" alt="Заказ">
</p>

## Демо-вход и первая настройка

После установки создаются демо-пользователи:
- `admin / admin123` — администратор
- `manager / manager123` — менеджер
- `cashier / cashier123` — касса
- `waiter / waiter123` — официант

**Сразу после первого входа:**
1. Смените пароли в разделе «Сотрудники».
2. В «Настройках» укажите бренд, домен, контакты, Telegram-бота.
3. Добавьте реальные ключи платёжных систем (Stripe / армянские провайдеры / POS-терминал).
4. Заведите товары на склад (ресторан и отель отдельно) и техкарты блюд: Меню → Изменить → Техкарта.
5. Для доступа с телефонов откройте порты 8080/8081 в firewall.

## Резервная копия

```bash
# портативная версия
cp ~/IjevanResort/data/aurora.db ~/aurora-backup-$(date +%F).db
# .deb версия
sudo cp /var/lib/ijevan-resort/aurora.db ~/aurora-backup-$(date +%F).db
```
Загруженные фото: `~/IjevanResort/app/static/img/uploads/` (или `/opt/ijevan-resort/static/img/uploads/`).

## Фото отеля и ресторана

| | |
|---|---|
| ![Территория](images/hero-resort.webp) | ![Номер Deluxe](images/room-deluxe.webp) |
| ![Коттедж в лесу](images/cottage-forest.webp) | ![Зал ресторана](images/restaurant-hall.webp) |
| ![Кухня](images/dish-steak.webp) | ![Номер Suite](images/room-suite.webp) |

## Структура репозитория

```text
index.html, styles.css, app.js   — сайт программы (GitHub Pages)
images/                          — фото отеля, ресторана, скриншоты и Android-приложения
downloads/                       — установочные файлы 1.0.2 и APK
README.md                        — описание, команды, инструкция
```

> В репозитории только публичная часть: сайт, фото, установочные файлы и инструкция. Исходный код сервера хранится отдельно. Никогда не загружайте сюда `data/`, `*.db`, ключи платёжных систем, токены Telegram и реальные пароли.

## Лицензия

© 2026 Ijevan Resort. Все права защищены. Разрешается скачивать и использовать программу по назначению; перепродажа и перепубликация без разрешения правообладателя запрещены.
