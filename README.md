# Mikaelinmaalaus Website

A modern, responsive website for **Mikaelinmaalaus**, a Finnish painting service focused on clean workmanship, clear pricing, and trustworthy customer communication.

The website is built with **Astro** and **Tailwind CSS**, with a lightweight structure designed for speed, SEO, and easy future maintenance.

## Project Overview

This project presents Mikaelinmaalaus as a professional local painting service through a clean landing page, service information, reference images, a contact page, and a simple price calculator flow.

The goal of the site is to make it easy for customers to:

- Understand what Mikaelinmaalaus offers
- View before-and-after project references
- Request a painting estimate
- Contact the company quickly
- Build trust through clear messaging and visual proof of work

## Main Features

- Responsive homepage
- Clear call-to-action buttons
- Price estimate / calculator page
- Before-and-after references page
- Contact page with phone and email details
- Story page explaining the brand background
- Reusable Astro components
- Tailwind CSS styling
- SEO-friendly static site structure

## Tech Stack

- **Astro**
- **Tailwind CSS**
- **JavaScript**
- **HTML / CSS**
- **PostCSS**
- **Astro Sitemap**

## Project Structure

```text
/
├── public/
├── src/
│   ├── components/
│   │   ├── ContactForm.astro
│   │   ├── Footer.astro
│   │   └── Header.astro
│   ├── layouts/
│   │   └── Layout.astro
│   └── pages/
│       ├── index.astro
│       ├── laskuri.astro
│       ├── referenssit.astro
│       ├── tarinamme.astro
│       └── yhteystiedot.astro
├── astro.config.mjs
├── package.json
├── tailwind.config.js
└── tsconfig.json