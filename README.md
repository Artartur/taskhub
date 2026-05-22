# TaskHub

An application where you can create tasks to be done.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [npm](https://www.npmjs.com/) (comes with Node.js)

### Clone the repository

```bash
git clone git@github.com:Artartur/taskhub.git
cd taskhub
```

### Installation

Install the dependencies:

```bash
npm install
```

### Configuration

Create a `.env.local` file at the root of the project and set the required environment variables:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

> Adjust `NEXT_PUBLIC_API_URL` to point to your backend API.

### Running in development

```bash
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000).

### Running tests

```bash
npm test
```

### Building for production

```bash
npm run build
npm start
```
