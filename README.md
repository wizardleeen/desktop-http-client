# Desktop HTTP Client

A modern desktop HTTP client application built with Electron, React, and TypeScript. Similar to Postman, this tool allows you to test and debug HTTP APIs with a clean, intuitive interface.

## Features

### 🚀 Core Functionality
- **HTTP Methods**: Support for GET, POST, PUT, DELETE, PATCH, HEAD, OPTIONS
- **Request Building**: Easy-to-use interface for constructing HTTP requests
- **Response Viewing**: Beautiful syntax-highlighted response viewer
- **Request Collections**: Organize and manage multiple API requests

### 💡 User Experience
- **Modern UI**: Clean, responsive interface built with Tailwind CSS
- **Syntax Highlighting**: JSON syntax highlighting powered by Monaco Editor
- **Request History**: Keep track of all your API requests
- **Keyboard Shortcuts**: Quick actions with keyboard shortcuts

### 🔧 Request Features
- **URL Parameters**: Add and manage query parameters
- **Headers Management**: Custom headers with enable/disable toggles
- **Request Body**: JSON body editor with syntax highlighting
- **Request Duplication**: Easily duplicate requests for testing variations

### 📊 Response Features
- **Status Information**: Clear status codes with color coding
- **Response Time**: Track API response times
- **Response Size**: Monitor response payload sizes
- **Headers Viewer**: Inspect response headers
- **JSON Formatting**: Beautiful JSON response formatting

## Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/wizardleeen/desktop-http-client.git
   cd desktop-http-client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Create distributable**
   ```bash
   npm run dist
   ```

### Project Structure

```
desktop-http-client/
├── electron/           # Electron main process
│   ├── main.ts        # Main Electron entry point
│   └── tsconfig.json  # TypeScript config for Electron
├── src/               # React application
│   ├── components/    # React components
│   │   ├── Sidebar.tsx
│   │   ├── RequestPanel.tsx
│   │   └── ResponsePanel.tsx
│   ├── types.ts       # TypeScript type definitions
│   ├── App.tsx        # Main React component
│   ├── main.tsx       # React entry point
│   └── index.css      # Global styles
├── public/            # Static assets
└── dist/              # Build output
```

## Tech Stack

- **Electron**: Cross-platform desktop application framework
- **React 18**: Modern React with hooks and functional components
- **TypeScript**: Type-safe JavaScript development
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework
- **Monaco Editor**: VS Code's editor for syntax highlighting
- **Axios**: HTTP client for making requests
- **Lucide React**: Beautiful icons

## Building & Distribution

The application can be built for multiple platforms:

- **Windows**: Creates NSIS installer
- **macOS**: Creates DMG package
- **Linux**: Creates AppImage

```bash
# Build for current platform
npm run dist

# Build for specific platform
npm run dist -- --win
npm run dist -- --mac
npm run dist -- --linux
```

## Features in Detail

### Request Management
- Create, duplicate, and delete requests
- Organize requests in a sidebar
- Quick access to recently used requests
- Request naming and organization

### HTTP Methods Support
- Full support for all common HTTP methods
- Method-specific UI adaptations
- Color-coded method indicators

### Advanced Request Configuration
- Query parameters with enable/disable toggles
- Custom headers management
- JSON request body with syntax validation
- URL encoding and parameter handling

### Response Analysis
- Status code visualization with color coding
- Response time measurement
- Response size calculation
- Header inspection
- JSON response formatting and syntax highlighting

### User Interface
- Responsive design that works on different screen sizes
- Dark/light theme support (system preference)
- Keyboard shortcuts for common actions
- Context menus for quick actions

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Inspired by Postman and other HTTP client tools
- Built with modern web technologies
- Designed for developer productivity
