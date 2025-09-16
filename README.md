# WHOIS Domain Lookup Application

A full-stack web application that provides comprehensive WHOIS domain information including registration details and contact information.

## Features

- **Domain Information Lookup**: Get domain name, registrar, registration/expiration dates, estimated domain age, and hostnames
- **Contact Information Lookup**: Retrieve registrant, technical, and administrative contact details
- **Modern UI**: Clean, responsive interface built with React and Bootstrap
- **Error Handling**: Graceful error handling for invalid domains and API failures
- **Real-time Updates**: Dynamic loading states and immediate results display

## Technology Stack

### Backend
- **Node.js** with Express.js framework
- **Axios** for HTTP requests to WHOIS API
- **CORS** enabled for cross-origin requests
- **dotenv** for environment variable management

### Frontend
- **React** with TypeScript
- **Bootstrap** for responsive styling
- **Axios** for API communication
- **Font Awesome** for icons

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- WHOIS API key from [WhoisXMLAPI](https://whoisxmlapi.com/)

## Installation and Setup

### 1. Clone or Download the Project

```bash
cd whois-app
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
WHOIS_API_KEY=your_whois_api_key_here
PORT=5001
```

**Important**: Get your free WHOIS API key from [WhoisXMLAPI](https://whoisxmlapi.com/) after creating an account.

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

## Running the Application

### 1. Start the Backend Server

```bash
cd backend
npm start
```

The backend server will run on `http://localhost:5001`

For development with auto-restart:
```bash
npm run dev
```

### 2. Start the Frontend Application

In a new terminal:

```bash
cd frontend
npm start
```

The frontend application will run on `http://localhost:3000`

## Usage

1. Open your browser and navigate to `http://localhost:3000`
2. Enter a domain name (e.g., "amazon.com") in the input field
3. Select the type of information you want:
   - **Domain Information**: Registration details, dates, and hostnames
   - **Contact Information**: Registrant and contact details
4. Click "Lookup Domain" to fetch the information
5. View the results in the formatted table below

## API Endpoints

### GET `/api/whois/:domain`

Retrieves WHOIS information for a specified domain.

**Parameters:**
- `domain` (URL parameter): The domain name to lookup
- `type` (query parameter): Either "domain" or "contact"

**Example:**
```
GET http://localhost:5001/api/whois/amazon.com?type=domain
```

**Response Format:**

Domain Information:
```json
{
  "domainName": "amazon.com",
  "registrar": "MarkMonitor, Inc.",
  "registrationDate": "1994-11-01T05:00:00Z",
  "expirationDate": "2024-10-31T04:00:00Z",
  "estimatedAge": "10957 days",
  "hostnames": "ns1.p31.dynect.net, ns2.p31..."
}
```

Contact Information:
```json
{
  "registrantName": "Amazon Technologies, Inc.",
  "technicalContactName": "Amazon Technologies, Inc.",
  "administrativeContactName": "Amazon Technologies, Inc.",
  "contactEmail": "hostmaster@amazon.com"
}
```

### GET `/health`

Health check endpoint that returns server status.

## Project Structure

```
whois-app/
├── backend/
│   ├── server.js          # Main server file with API endpoints
│   ├── package.json       # Backend dependencies
│   ├── .env.example       # Environment variables template
│   └── .env              # Environment variables (create this)
├── frontend/
│   ├── src/
│   │   ├── App.tsx        # Main React component
│   │   ├── App.css        # Custom styles
│   │   └── index.tsx      # React entry point
│   ├── public/
│   │   └── index.html     # HTML template
│   └── package.json       # Frontend dependencies
└── README.md             # This file
```

## Error Handling

The application handles various error scenarios:

- **Invalid domain names**: Client-side validation and server-side error responses
- **API key issues**: Clear error messages for authentication problems
- **Network errors**: Timeout and connection error handling
- **Domain not found**: Specific messaging for non-existent domains
- **Rate limiting**: Graceful handling of API rate limits

## Testing

Test the application with known domains:

- `amazon.com` - Well-established domain with full information
- `google.com` - Another reliable test domain
- `nonexistentdomain12345.com` - Test error handling

## Deployment

### Production Build

1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Serve the backend on your preferred hosting platform
3. Update the frontend API URL to point to your production backend
4. Ensure your WHOIS API key is properly configured in production environment variables

### Environment Variables

- `WHOIS_API_KEY`: Your WhoisXMLAPI key
- `PORT`: Server port (default: 5001)

## Security Considerations

- API keys are stored in environment variables, not committed to version control
- CORS is configured to allow frontend access
- Input validation is performed on domain names
- Error messages don't expose sensitive information

## License

MIT License - feel free to use this project for educational or commercial purposes.

## Support

For issues related to:
- **WHOIS API**: Contact [WhoisXMLAPI Support](https://whoisxmlapi.com/support)
- **Application bugs**: Check the console for error messages and ensure all dependencies are properly installed

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

**Note**: This application requires a valid WHOIS API key to function. The free tier provides sufficient requests for testing and development purposes.