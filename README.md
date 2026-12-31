# SOUL TRAP – Spectral Presence Scanner

## Project Overview

SOUL TRAP is a cybersecurity awareness project designed to demonstrate social engineering risks and educate users about online privacy, digital security, and personal data exposure.

The project provides an interactive website experience to help users understand browser permissions and the importance of protecting personal information online.

## Objectives

- Create awareness about social engineering techniques.
- Demonstrate the importance of online privacy.
- Educate users about browser permissions.
- Highlight the risks of sharing personal information online.
- Promote responsible and secure internet usage.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Node.js
- Python
- WebSocket

## Features

- Interactive web interface.
- Browser-based awareness demonstration.
- Node.js backend server.
- Real-time WebSocket communication.
- Educational cybersecurity experience.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Sudhxrshxn/SOUL-TRAP.git
```

### 2. Navigate to the Project Directory

```bash
cd SOUL-TRAP
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Access the Application

Open the following URL in your browser:

```text
http://localhost:8080
```

## Optional Hosting Using Ngrok

Ngrok allows you to temporarily expose your locally running application through a public HTTPS URL.

### 1. Install Ngrok

Download Ngrok from:

https://ngrok.com/download

### 2. Configure Authentication

```bash
ngrok config add-authtoken YOUR_AUTHTOKEN
```

Replace `YOUR_AUTHTOKEN` with your Ngrok authentication token.

### 3. Run the Application

In the first terminal:

```bash
npm run dev
```

### 4. Start the Ngrok Tunnel

Open a second terminal and execute:

```bash
ngrok http 8080
```

### 5. Access the Public URL

Copy the HTTPS forwarding URL displayed by Ngrok and open it in your browser.

**Note:** Keep both terminals running while accessing the application. The public URL becomes unavailable when the Ngrok tunnel is stopped. Only expose a version configured for transparent, consent-based demonstrations.

## Privacy and Ethical Considerations

- Obtain explicit permission before accessing any device resource.
- Clearly explain what information is requested and why.
- Never collect or share personal information without informed consent.
- Use only authorized devices and environments.
- Respect user privacy and applicable laws.

## Disclaimer

This project is developed for educational and cybersecurity awareness purposes only. Unauthorized use or misuse is strictly discouraged. Always follow ethical cybersecurity practices and obtain proper authorization.

## Developer

**Project:** SOUL TRAP – Spectral Presence Scanner  
**Category:** Cybersecurity Awareness  
**Repository:** https://github.com/Sudhxrshxn/SOUL-TRAP
