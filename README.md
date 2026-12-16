# Get It Done 🚀

A clean, responsive todo app built with React. Login to add, edit, complete and delete your todos, then sort, search and filter them. Every change shows up instantly, while it saves to the server in the background.

## Live Demo

[[demo] ](https://youtu.be/hN0xBVbevV4)
- Will share the live deployed link here once that is done.

## Features

- **Authentication**: log in and log off, with protected pages that send you back to where you were after logging in
- **Add todos** with instant (optimistic) updates that roll back if the server request fails
- **Mark todos complete** with custom-styled checkboxes
- **Edit todos inline** by clicking (or pressing Enter on) a todo's title
- **Delete todos** with a confirmation prompt
- **Sort** by creation date or title, ascending or descending
- **Search as you type**, debounced to avoid extra server requests
- **Filter by status** (All, Active, Completed), saved in the URL so filters can be bookmarked and shared
- **Pagination** for large todo lists
- **Profile page** with todo statistics and a completion progress bar
- **Input validation**: required fields, length limits and text sanitizing
- **Friendly error messages** with clear/reset actions
- **Responsive design** for mobile, tablet and desktop
- **Keyboard accessible**, with visible focus indicators throughout

## Technologies Used

- [React](https://react.dev/): UI library (`useState`, `useEffect`, `useReducer`, `useContext`, `useMemo`, `useRef`, custom hooks)
- [React Router](https://reactrouter.com/): client-side routing, protected routes and URL search params
- [Vite](https://vite.dev/): dev server and build tool
- [Tailwind CSS v4](https://tailwindcss.com/): utility-first styling with a custom theme
- [ESLint](https://eslint.org/): code linting

## Screenshots

### Desktop
![Desktop view](./todo-list/screenshots/desktop.png)

### Mobile
![Mobile view](./todo-list/screenshots/mobile.png)


## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) version 20 or later
- npm (comes with Node.js)
- The backend API running locally. The Vite dev server forwards `/api` requests to it.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/SemharTes/todo-list.git
   ```
2. Move into the frontend folder:
   ```bash
   cd [your-repo-name]/todo-list
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Make sure the backend API is running, then start the dev server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3001](http://localhost:3001) in your browser.

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Starts the development server with hot reloading at `http://localhost:3001` |
| `npm run build` | Builds an optimized production version into the `dist/` folder |
| `npm run preview` | Serves the production build locally so you can test it before deploying |
| `npm run lint` | Runs ESLint to check the code for problems |

## Design Decisions

**Styling approach:** I chose Tailwind CSS for a polished look with minimal custom CSS. Colors are defined once as CSS custom properties in a Tailwind `@theme` block, and reusable classes (`.btn`, `.input`, `.card`, `.alert-error`, `.checkbox`, `.spinner`) keep components consistent.

**Color scheme:** each color has one job:
- **Primary (indigo):** main actions and the active navigation link
- **Secondary (slate):** supporting text and secondary buttons
- **Accent (emerald):** completed todos and progress
- **Danger (rose):** errors and delete actions

Darker shades are used for text so everything meets accessible contrast levels.

**Layout:** a mobile-first, centered single-column layout groups related controls into cards. They stack on phones and spread into rows on larger screens.

**State management:**
- Todo state uses `useReducer` with START/SUCCESS/ERROR actions for every async operation.
- Authentication is shared through React Context, which avoids prop drilling.
- Status filter and pagination live in the URL, so views can be bookmarked.

**Accessibility:** semantic HTML, labeled inputs, visible keyboard focus outlines, `role="alert"` for errors and `aria-live` for validation messages.

## Future Improvements

- Toggle todos back to active
- Stay logged in after a page refresh
- Use the API's pagination data to show total pages
- Due dates and priority levels
- Dark mode
- Undo for deleted todos
- Drag-and-drop reordering
- Automated tests with Vitest and React Testing Library

## License

This project is licensed under the MIT License. See the [LICENSE](./LICENSE) file for details.


## Contact

**Semhar**

- GitHub: [@SemharTes](https://github.com/SemharTes)
- LinkedIn: [@myLinkedin](https://www.linkedin.com/in/semhar-tes/)
