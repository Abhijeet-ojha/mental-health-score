# Mindful — Mental Health Score

A FastAPI prediction API with a responsive HTML, CSS, and JavaScript check-in page.

## Run locally

1. Install the Python dependencies:

   ```powershell
   python -m pip install -r requirements.txt
   ```

2. Start the app from the project directory:

   ```powershell
   python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
   ```

3. Open <http://127.0.0.1:8000/>. The API documentation is at <http://127.0.0.1:8000/docs>.

The app serves the frontend and API from the same origin. On Render, use `pip install -r requirements.txt` as the build command and `uvicorn main:app --host 0.0.0.0 --port $PORT` as the start command.

## Live deployment

- Main site: <https://mental-health-score-1-0v4f.onrender.com/>
- API docs: <https://mental-health-score-pvw6.onrender.com/docs>
- Prediction endpoint: <https://mental-health-score-pvw6.onrender.com/predict>

The frontend uses the local API during local development and this Render service for deployed requests.

## Model and data

The API loads `Mental_health_Model.pkl` from the project directory. The training notebook expects the source CSV at `/content/Student Social Media And Mental Health Impact.csv`; that dataset is not included. `.python-version` and the dependency pins keep the deployment runtime compatible with the serialized model.

The score is an estimate from a machine-learning model and is not a clinical diagnosis.
