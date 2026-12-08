# Mindful — Mental Health Score

A FastAPI prediction API with a responsive HTML, CSS, and JavaScript check-in page.

## Run locally

1. Install the Python dependencies:

   ```powershell
   python -m pip install -r requirements.txt
   ```

2. Start the API from the project directory:

   ```powershell
   python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
   ```

3. In a second terminal, serve the frontend:

   ```powershell
   python -m http.server 8765 --bind 127.0.0.1
   ```

4. Open <http://127.0.0.1:8765/>. The API documentation is at <http://127.0.0.1:8000/docs>.

The frontend sends check-ins to the local API at `http://127.0.0.1:8000/predict`.

## Model and data

The API loads `Mental_health_Model.pkl` from the project directory. The training notebook expects the source CSV at `/content/Student Social Media And Mental Health Impact.csv`; that dataset is not included.

The score is an estimate from a machine-learning model and is not a clinical diagnosis.
