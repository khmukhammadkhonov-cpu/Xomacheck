# Xomacheck в App Store — пошагово

В репозитории уже есть всё, чтобы собрать настоящее iOS-приложение **без Mac**:

| Что | Где |
|---|---|
| iOS-проект (Capacitor 8) | `native/ios/App` |
| Иконка 1024×1024 и экраны загрузки | `native/ios/App/App/Assets.xcassets` (исходники в `native/assets`) |
| Виджет для экрана «Домой» и экрана блокировки | `native/ios/App/XomacheckWidget` |
| Мост «приложение → виджет» | `native/ios/App/App/WidgetBridgePlugin.swift` |
| Облачная сборка | `codemagic.yaml` в корне |
| Политика конфиденциальности | https://khmukhammadkhonov-cpu.github.io/Xomacheck/privacy.html |

Идентификатор приложения (Bundle ID): **`uz.xomacheck.app`**, виджета: **`uz.xomacheck.app.widget`**, App Group: **`group.uz.xomacheck.app`**.

---

## Шаг 1. Аккаунт разработчика Apple (99 $ в год)
1. https://developer.apple.com/programs/enroll/ → войти своим Apple ID → оплатить.
2. Подтверждение обычно занимает от нескольких часов до 2 дней.

## Шаг 2. Создать приложение в App Store Connect
1. https://appstoreconnect.apple.com → «Приложения» → «+» → «Новое приложение».
2. Платформа iOS, название **Xomacheck**, основной язык — русский, Bundle ID — `uz.xomacheck.app`
   (если его нет в списке: developer.apple.com → Certificates, IDs & Profiles → Identifiers → «+» → App IDs → ввести `uz.xomacheck.app`).
3. SKU — любое, например `xomacheck-001`.
4. Открыть созданное приложение → «Информация о приложении» → скопировать **Apple ID** (число из 10 цифр).

## Шаг 3. Ключ API для Codemagic
1. App Store Connect → «Пользователи и доступ» → «Интеграции» → «App Store Connect API» → «+».
2. Название `Codemagic`, роль **App Manager** → «Создать».
3. Скачать файл `.p8` (скачивается **один раз**!), записать **Issuer ID** и **Key ID**.

## Шаг 4. Codemagic
1. https://codemagic.io → войти через GitHub → «Add application» → выбрать репозиторий `Xomacheck` → тип проекта «Other / codemagic.yaml».
2. Team settings → **Integrations** → «Developer Portal» → Connect: имя **`Xomacheck ASC`**, Issuer ID, Key ID и файл `.p8`.
3. В приложении → **Environment variables** → создать группу **`xomacheck`** и в ней переменную `ENABLE_WIDGET` = `false` (виджет включим позже, шаг 7).
4. В `codemagic.yaml` заменить `APP_STORE_APPLE_ID: 0000000000` на Apple ID из шага 2 (могу сделать сам — пришли число).

## Шаг 5. Первая сборка
- В Codemagic нажать **Start new build** → workflow «Xomacheck iOS → TestFlight».
- Или из репозитория: создать тег `ios-1` (каждая следующая сборка — `ios-2`, `ios-3` …).
- Сборка идёт ~15–25 минут. Codemagic сам создаст сертификат и профиль подписи и отправит сборку в TestFlight.
- Бесплатно в Codemagic — 500 минут на Mac в месяц, этого хватает примерно на 20 сборок.

## Шаг 6. Установить на свой iPhone через TestFlight
1. Поставить приложение **TestFlight** из App Store.
2. App Store Connect → твоё приложение → TestFlight → «Внутреннее тестирование» → добавить себя.
3. Через 10–30 минут после сборки придёт приглашение — установить Xomacheck.

## Шаг 7. Включить виджет (после того как обычная сборка прошла)
1. developer.apple.com → Identifiers → «+» → **App Groups** → `group.uz.xomacheck.app`.
2. Identifiers → `uz.xomacheck.app` → включить **App Groups** → Configure → отметить `group.uz.xomacheck.app` → Save.
3. Identifiers → «+» → App IDs → `uz.xomacheck.app.widget` → включить **App Groups** → отметить ту же группу.
4. Profiles → удалить старый профиль App Store для `uz.xomacheck.app` (Codemagic создаст новый, уже с App Group).
5. В Codemagic поменять `ENABLE_WIDGET` на `true` и запустить новую сборку.
6. На iPhone: долгое нажатие на экран «Домой» → «+» → Xomacheck → маленький или средний виджет. Есть и виджеты для экрана блокировки.

## Шаг 8. Отправить на проверку Apple
В App Store Connect заполнить карточку (тексты ниже), загрузить скриншоты, выбрать сборку и нажать «Отправить на проверку».

**Скриншоты готовы:** `native/store/screenshot-1.jpg` … `screenshot-6.jpg` (1320×2868, для iPhone 6,9″ — App Store сам уменьшит их для других iPhone).

**Что указать:**
- Категория: **Финансы**
- Политика конфиденциальности: `https://khmukhammadkhonov-cpu.github.io/Xomacheck/privacy.html`
- «Конфиденциальность приложения» (App Privacy) — ответы совпадают с `PrivacyInfo.xcprivacy` в проекте:
  - Отслеживание (tracking): **нет**
  - Финансовая информация → «Другие финансовые данные»: собирается (облако, по желанию), цель «Функциональность приложения», **не связана** с личностью
  - Пользовательский контент → «Другой пользовательский контент» (отзывы): цель «Функциональность приложения», не связан с личностью
  - Данные об использовании → «Взаимодействие с продуктом» (анонимный счётчик открытий): цель «Аналитика», не связано с личностью
- Возрастной рейтинг: 4+
- Шифрование: используется только стандартное (уже указано в `Info.plist`, вопрос не появится)

**Тексты для карточки (RU):**
- Подзаголовок (30 символов): `Траты, бюджет и отчёты`
- Ключевые слова (100 символов): `расходы,бюджет,траты,финансы,деньги,учёт,зарплата,сум,доходы,копилка,отчёт,виджет`
- Описание:
  > Xomacheck — простой и красивый учёт личных денег. Добавляй траты за 3 секунды, смотри, сколько осталось до конца месяца, и получай прогноз до зарплаты.
  >
  > • Траты и доходы по категориям, несколько карт и валют (сум, рубль, доллар, евро, тенге)
  > • Прогноз до зарплаты, календарь трат, сравнение с прошлым месяцем
  > • Красочные отчёты за месяц и год — картинкой или PDF
  > • Бюджеты, цели, долги и регулярные платежи
  > • Напоминания и виджет на экране «Домой»
  > • PIN-код и вход по Face ID
  > • Все данные хранятся на телефоне; облако — по желанию и с шифрованием
  > • Узбекский, русский и английский языки

---

## Для разработчика
```bash
cd native
npm ci
npm run copy-web          # скопировать веб-версию в native/www
npx cap sync ios          # обновить iOS-проект
npm run assets            # пересоздать иконку и заставку из native/assets
node scripts/add-widget.js  # добавить цель виджета (делает Codemagic при ENABLE_WIDGET=true)
```
Веб-код один и тот же для сайта и приложения: `app.js` сам понимает, что запущен внутри iOS, и включает Face ID, уведомления, виджет и сохранение файлов через системное меню.
Версия приложения в App Store берётся из `native/package.json` (`version`), номер сборки Codemagic увеличивает сам.
