# GoPay Button - Next.js

Halaman web sederhana dengan tombol GoPay yang akan mengarahkan ke aplikasi GoPay dengan deep link.

## Fitur

- Tombol GoPay dengan desain modern
- Deep link ke aplikasi GoPay
- Responsive design
- Loading state saat tombol diklik

## Cara Menjalankan

1. Install dependencies:
```bash
npm install
```

2. Jalankan development server:
```bash
npm run dev
```

3. Buka [http://localhost:3000](http://localhost:3000) di browser

## Deep Link

Tombol akan mengarahkan ke:
```
gojek://gopay/merchanttransfer?tref=A12025100307173289nyB8qqbCID&amount=12000&activity=GP%3ARR&callback_url=https%3A%2F%2Floan-miniapp.telkomsel.com%2Fsuccess%3Forder_id%3DLMAIP2025100302763GK9JU01736
```

## Requirements

- Node.js 18+
- Aplikasi GoPay terinstall di perangkat mobile
