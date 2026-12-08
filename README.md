# 📚 AjahzManga

**Your Ultimate Manga & Manhwa Reading Experience.**

AjahzManga is a modern manga and manhwa reading platform designed to give readers a beautiful, interactive, and personalised reading experience. Discover new stories, explore different genres, track your reading progress, and build your personal manga collection.

The platform is built with modern web technologies, focusing on responsive design, performance, accessibility, and a smooth user experience.

---

## ✨ Features

### 📖 Manga Discovery
- Browse a collection of manga and manhwa.
- Discover trending and popular titles.
- Explore different genres and categories.
- Search for manga by title.
- View manga descriptions, ratings, and other details.

### 📚 Reading Experience
- Dedicated manga reading interface.
- Browse available chapters.
- Navigate between chapters.
- Track reading progress.

### 👤 User Account
- User registration and login.
- Personalised user profiles.
- Manage personal reading libraries.
- Save favourite manga.
- View reading history.

### 💬 Community
- Comment on manga and chapters.
- Interact with other readers.
- Share opinions and recommendations.

### 📊 Admin Dashboard
- Manage manga collections.
- Monitor platform activities.
- View user statistics.
- Manage platform content.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Next.js | React framework and application routing |
| TypeScript | Type safety and maintainable code |
| Tailwind CSS | Responsive styling and UI design |
| Supabase | Database and authentication |
| Lucide React | Icons |
| Recharts | Dashboard charts and statistics |
| React Hook Form | Form management |
| Zod | Form validation |

---

## 🎨 Design

AjahzManga uses a modern dark-themed interface designed to provide a comfortable reading and browsing experience.

**Design highlights:**
- Dark-themed interface.
- Orange accent colours.
- Modern card-based layouts.
- Responsive navigation.
- Clean typography.
- Interactive components.

---

## 🚀 Getting Started

Follow these instructions to run AjahzManga locally.

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/ajahzmanga.git
```

### 2. Navigate into the project

```bash
cd ajahzmanga
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the root directory.

Add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Replace the placeholder values with your actual Supabase project credentials.

### 5. Start the development server

```bash
npm run dev
```

### 6. Open your browser

Visit:

```text
http://localhost:3000
```

---

## 📁 Project Structure

```text
ajahzmanga/
│
├── public/
│   ├── images/
│   └── icons/
│
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   ├── discover/
│   │   ├── manga/
│   │   ├── reader/
│   │   ├── login/
│   │   ├── register/
│   │   ├── profile/
│   │   └── dashboard/
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── manga/
│   │   ├── reader/
│   │   └── dashboard/
│   │
│   ├── lib/
│   ├── hooks/
│   └── types/
│
├── .env.local
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

*Note: This represents the intended project organisation; adjust it as your implementation evolves.*

---

## 🗺️ Future Improvements

AjahzManga is an ongoing development project. Future improvements include:

- [ ] Complete user authentication.
- [ ] Full Supabase database integration.
- [ ] Advanced manga search and filtering.
- [ ] Personalised recommendations.
- [ ] Complete manga reading functionality.
- [ ] Reading progress synchronisation.
- [ ] Community discussion forum.
- [ ] User notification system.
- [ ] Admin content management.
- [ ] Improved mobile experience.

---

## 🔒 Security

- Keep private credentials out of your source code.
- Use environment variables for configuration.
- Implement appropriate Supabase Row Level Security (RLS) policies.
- Protect authenticated routes and user information.

---

## 👨‍💻 Developer

**Developed as a personal portfolio project to explore modern frontend development, application architecture, database integration, and interactive web experiences.**

### Technologies & Interests
- Frontend Development
- React & Next.js
- TypeScript
- Tailwind CSS
- API Integration
- UI/UX Design

---

## 📄 License

This project is currently intended for educational and portfolio purposes.

---

**AjahzManga — Discover. Read. Explore. Repeat.** 📚
