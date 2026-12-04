# QalaQuest (Docker + GitHub Actions)

Одностраничное веб-приложение на React + Vite для выбора городских квестов в Алматы, Астане и Шымкенте, проверки погоды и ведения личного списка планов — упаковано в Docker-образ на базе Nginx с автоматической проверкой и доставкой через GitHub Actions.

## Сборка и запуск в Docker

```powershell
docker build -t qalaquest:local .
docker run -d --name qalaquest-local -p 127.0.0.1:8080:80 qalaquest:local
docker ps --filter name=qalaquest-local
```

После запуска приложение доступно по адресу `http://127.0.0.1:8080/`.

Остановка и удаление контейнера:

```powershell
docker rm -f qalaquest-local
```

## Развёртывание проверенного образа из GitHub Actions

Скачайте артефакт `qalaquest-image` из последнего успешного запуска `main`, распакуйте `qalaquest.tar` и выполните:

```powershell
docker load -i qalaquest.tar
docker run -d --name qalaquest-cd -p 127.0.0.1:8081:80 qalaquest:ci
docker ps --filter name=qalaquest-cd
```

Приложение откроется на `http://127.0.0.1:8081/`.

## Локальный запуск без Docker

Требуется Node.js 22.12+ или 24 LTS:

```powershell
npm.cmd ci
npm.cmd run dev
```

Погодные данные: [Open-Meteo API](https://open-meteo.com/en/docs) и локальный набор `public/demo-weather.json`.

Checked with GitHub Actions CI.
