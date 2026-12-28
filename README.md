# AI Chatbot – Spring Boot, Spring AI, Ollama & React

An AI-powered chatbot built using **Java, Spring Boot, Spring AI, Ollama and React.js**. The application allows users to interact with a locally running Large Language Model (LLM) through a web-based chat interface.

The project demonstrates how to integrate a locally hosted AI model with a Spring Boot backend and React frontend, including conversation memory and REST API communication.

## Project Overview

The application follows a client-server architecture:

- **React.js** provides the interactive chatbot interface.
- **Spring Boot** handles incoming requests and backend processing.
- **Spring AI** simplifies communication with the AI model.
- **Ollama** runs the Large Language Model locally.
- **Chat Memory** maintains conversation context so the AI can refer to previous messages.

## Technology Stack

| Technology | Purpose |
|---|---|
| Java 17+ | Backend programming |
| Spring Boot | Backend application |
| Spring AI | AI model integration |
| Ollama | Local LLM runtime |
| React.js | Frontend development |
| JavaScript | Frontend logic |
| REST API | Frontend-backend communication |
| Maven | Dependency management |

## Architecture

              USER
                |
                v
        REACT FRONTEND
                |
                | HTTP Request
                v
        SPRING BOOT BACKEND
                |
                v
          CHAT CONTROLLER
                |
                v
           CHAT SERVICE
                |
                v
          SPRING AI
                |
                v
          CHAT MEMORY
                |
                v
             OLLAMA
                |
                v
          LOCAL LLM MODEL
                |
                v
         AI GENERATED RESPONSE
                |
                v
         SPRING BOOT BACKEND
                |
                v
          REACT FRONTEND
                |
                v
          DISPLAY RESPONSE
```

## How Does It Work?

### 1. User sends a message

The user enters a message in the React chatbot interface.

Example:

```
My name is Rahul.
```

React captures the message and sends an HTTP request to the Spring Boot backend.

### 2. Spring Boot receives the request

The Chat Controller receives the message through a REST API endpoint.

Its responsibilities include:
- Accepting user messages.
- Validating incoming requests.
- Calling the Chat Service.
- Returning the AI response to React.

### 3. Chat Service processes the message

The Chat Service is responsible for handling the chatbot business logic.

It uses Spring AI's ChatClient to communicate with the configured language model.

### 4. Spring AI communicates with Ollama

Spring AI sends the user prompt to Ollama.

Ollama runs the configured LLM locally and generates an appropriate response.

Example:

```
User: My name is Rahul.

AI: Nice to meet you, Rahul!
```

### 5. Conversation Memory

The application uses conversation memory to maintain context across multiple messages.

For example:

```
User: My name is Rahul.

AI: Nice to meet you, Rahul!

User: What is my name?

AI: Your name is Rahul.
```

Conversation memory helps the AI understand previous messages instead of treating every request as a completely new conversation.

**Note:** Conversation memory must be associated with a consistent conversation ID. Without that, previous messages may not be available to the next request.

### 6. Response displayed in React

After the AI generates a response:

1. Spring Boot receives the response.
2. The controller returns it through the REST API.
3. React receives the response.
4. The chatbot displays the AI message on the screen.

## Project Structure


ai-chatbot/
│
├── backend/
│   ├── src/main/java/
│   │   └── ...
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── README.md
└── .gitignore
```

*The structure above is illustrative. Update it to match the actual project folders.*

## Prerequisites

Install the following:

- Java 17 or later
- Maven
- Node.js and npm
- Ollama

## Installation and Setup

### Step 1: Install Ollama

Download Ollama:

https://ollama.com/download

### Step 2: Download an AI Model

Example using Llama 3.2:

```bash
ollama pull llama3.2
```

Start Ollama:

```bash
ollama serve
```

### Step 3: Run Spring Boot Backend

Navigate to the backend directory:

```bash
cd backend
```

Run the application:

```bash
mvn spring-boot:run
```

### Step 4: Run React Frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start React:

```bash
npm start
```

Use the appropriate start command configured in your `package.json`.

## Configuration

Configure your Ollama model and connection in Spring Boot's `application.properties`.

Example:

```properties
spring.ai.ollama.base-url=http://localhost:11434
spring.ai.ollama.chat.options.model=llama3.2
```

Make sure the configured model is available in Ollama.

## Current Features

- Local AI chatbot using Ollama.
- Spring Boot REST API integration.
- React chatbot interface.
- Spring AI ChatClient integration.
- Conversation memory.
- Input validation and exception handling.

## Future Enhancements

- Persistent chat history using a database.
- User authentication and authorization.
- Multiple conversation management.
- Support for multiple AI models.
- Streaming AI responses.
- Chat history management.
- Docker deployment.

## Learning Objectives

This project demonstrates practical implementation of:

- Integrating LLMs into Java applications.
- Building AI-powered applications using Spring AI.
- Running local AI models using Ollama.
- REST API development using Spring Boot.
- Frontend and backend integration using React.
- Managing conversational context using AI memory.

## Author

Developed as a hands-on project to explore Generative AI integration with Java Spring Boot and React.

