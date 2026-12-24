# Todo Web

Frontend Web Application สำหรับจัดการรายการสิ่งที่ต้องทำ (Todo List) พัฒนาด้วย **Vue 3, TypeScript และ Vite**

## Tech Stack

- Frontend: Vue.js 3
- Language: TypeScript
- Build Tool: Vite
- API Communication: Fetch API
- Backend: AdonisJS 5
- Database: PostgreSQL

## Requirements

- Node.js และ npm
- Git
- Todo API (Backend)

## Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/natthawat15112548-spec/todo-web.git
cd todo-web
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

เปิดเว็บไซต์ที่:

`http://localhost:5173`

## Backend Configuration

ก่อนใช้งาน Frontend ต้องเปิด Todo API ให้ทำงานที่:

`http://localhost:3333`

Frontend ใช้ Vite Proxy เพื่อส่ง API Requests ไปยัง Backend โดยกำหนดไว้ใน `vite.config.ts`

```ts
server: {
  proxy: {
    '/api': 'http://localhost:3333'
  }
}
```

## Features

- Display Todo List
- Add new Todo
- Edit Todo title
- Mark Todo as completed
- Delete Todo
- Filter Todo by status
- Display remaining Todo count

## Project Structure

```text
todo-web/
├── src/
│   ├── api.ts
│   ├── App.vue
│   └── main.ts
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Repository

[GitHub - Todo Web](https://github.com/natthawat15112548-spec/todo-web)