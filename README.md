# Handwritten Digit Predictor

A web application that predicts handwritten digits (0–9) using an ONNX machine learning model served through a FastAPI backend. The frontend communicates with the backend using WebSockets for real-time predictions.

---

## Features

- Upload an image of a handwritten digit
- Preview the uploaded image
- Real-time prediction using WebSockets
- Displays predicted digit and confidence score
- FastAPI backend with ONNX Runtime inference

---

## Tech Stack

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- FastAPI
- ONNX Runtime
- NumPy
- Pillow

---

## Project Structure

```
task1/
│
├── backend/
│   ├── main.py
│   ├── model.py
│   ├── mnist-12.onnx
│   └── requirements.txt
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── README.md
```

---

## Installation

### Clone the repository

```bash
git clone <repository-url>
cd task1
```

### Create a virtual environment

```bash
python -m venv venv
```

### Activate the virtual environment

Windows:

```bash
venv\Scripts\activate
```

Linux/macOS:

```bash
source venv/bin/activate
```

### Install dependencies

```bash
pip install -r backend/requirements.txt
```

---

## Running the Backend

Navigate to the backend folder:

```bash
cd backend
```

Start the FastAPI server:

```bash
uvicorn main:app --reload
```

The backend will run at:

```
http://127.0.0.1:8000
```

Swagger documentation:

```
http://127.0.0.1:8000/docs
```

---

## Running the Frontend

Open the `frontend` folder using Live Server (VS Code) or any local web server.

Then open:

```
index.html
```

---

## Workflow

1. User uploads a handwritten digit image.
2. The image is previewed in the browser.
3. The frontend converts the image into binary data.
4. The binary data is sent to the backend through a WebSocket.
5. The ONNX model performs inference.
6. The backend returns the predicted digit and confidence score.
7. The frontend displays the prediction.

---

## Output

Example:

```
Digit: 7
Confidence: 98.24%
```

---

## Author

Harsh Shekhar
