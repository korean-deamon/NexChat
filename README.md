# NexChat - Real-time Communication

NexChat is a fast, real-time chat application built using **FastAPI** and **WebSockets**. It provides a clean, minimalistic interface for users to communicate seamlessly.

## Features
- **Real-time Messaging**: Uses WebSockets to instantly broadcast messages.
- **Message History**: Saves chat history in an SQLite database using SQLAlchemy so you never lose context.
- **Minimalist UI**: A clean, distraction-free interface carefully separated into HTML, CSS, and JS components.
- **Custom Middleware**: Tracks request processing times dynamically.

## Project Structure
```text
.
├── app/
│   ├── main.py        # FastAPI application, routing, and WebSocket logic
│   ├── database.py    # Database connection setup
│   ├── models.py      # SQLAlchemy ORM models
│   └── schemas.py     # Pydantic schemas for data validation
├── static/
│   ├── css/           # Styling files (minimal design)
│   └── js/            # Client-side WebSocket and UI logic
├── templates/
│   └── chat.html      # Jinja2 template for the frontend
├── .gitignore
├── requirements.txt
└── README.md
```

## Requirements
- Python 3.10+
- `pip`

## Installation

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone <your-repository-url>
   cd something
   ```

2. **Create a virtual environment**:
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   ```

3. **Install the dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

## Running the Application

Start the FastAPI application using `uvicorn`:
```bash
uvicorn app.main:app --reload
```

Then, open your web browser and navigate to: [http://127.0.0.1:8000](http://127.0.0.1:8000)

## Usage
- Enter a display name on the login screen to join.
- Send messages in real-time.
- Open multiple tabs or browsers to test the real-time functionality.
