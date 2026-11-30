# FraudShield — Machine Learning for Insurance Fraud Detection

FraudShield is an individual CSD 302 Machine Learning course project based on problem statement 22: identify potentially fraudulent insurance claims using claim details and customer history. It is an academic decision-support prototype; model flags require human review.

## Repository contents

| File | Purpose |
|---|---|
| `notebooks/FraudShield_CSD302_Project.ipynb` | Google Colab/Jupyter workflow: exploration, cleaning, preprocessing, model comparison, cross-validation, tuning and held-out evaluation |
| `REPORT.md` | Short course-project report template; complete the dataset source and actual results after running the notebook |
| `PRESENTATION.md` | Slide-by-slide presentation outline and viva questions |
| `app.py` | Interactive Streamlit dashboard for data exploration, Random Forest training, evaluation and claim scoring |
| `requirements.txt` | Python dependencies |
| `.gitignore` | Ignores local environments and secrets |

## Course guideline coverage

- **Problem framing:** insurance claim fraud detection (course problem statement 22).
- **Data workflow:** inspection, missing-value handling, duplicate removal, encoding, scaling and stratified train/test split.
- **Model comparison:** Logistic Regression and Random Forest.
- **Tuning:** stratified 5-fold cross-validation and GridSearchCV on training data.
- **Honest evaluation:** held-out test metrics, confusion matrix and ROC curve.
- **Ethics:** bias in historical labels, privacy, human oversight and limitations.
- **Deliverables:** notebook, report template and presentation outline are included.

## Dataset — important

The dataset is **not committed** to this repository. Upload the CSV when running the notebook or app. The project notebook expects `fraud_reported` as the target by default; change `TARGET` if your file uses a different column.

The course guideline asks for a publicly available dataset (or a documented synthetic dataset). Before submission, add the exact dataset page URL and licence/usage terms to `REPORT.md` and the presentation. Do not claim a source or licence unless you have verified it. Never commit private customer records to a public repository.

## Run the notebook in Google Colab

1. Open `notebooks/FraudShield_CSD302_Project.ipynb` on GitHub.
2. Choose **Open in Colab** (or download the notebook and upload it to Colab).
3. Run cells from top to bottom and upload your CSV when prompted.
4. Verify that the target labels are mapped correctly: 0 = genuine, 1 = fraud.
5. Copy the actual results into `REPORT.md` and `PRESENTATION.md`. Do not invent metrics.

## Run the interactive dashboard locally

Requires Python 3.10 or later.

```bash
git clone https://github.com/Gademanojreddy123/FraudShield_Machine-Learning-for-Insurance-Fraud-Detection.git
cd FraudShield_Machine-Learning-for-Insurance-Fraud-Detection
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate
pip install -r requirements.txt
streamlit run app.py
```

Upload the CSV using the app sidebar. Select the target column and identify the value that means fraud.

## Deploy as a website

1. Sign in to [Streamlit Community Cloud](https://share.streamlit.io/).
2. Create an app from this GitHub repository.
3. Select branch `main` and main file `app.py`.
4. Deploy and upload the dataset through the app.

## Evaluation and responsible use

Accuracy alone is not enough for imbalanced fraud data. Review fraud-class precision, recall, F1-score, ROC-AUC and the confusion matrix. False positives may send genuine claims for unnecessary investigation; false negatives may miss fraud. The app's score is not proof of fraud and must not automatically reject claims.

This is a classroom prototype, not a validated production system. Performance depends on the dataset, target quality, class balance and split. Protect personal information, follow the dataset terms, and require human review.

## Technology

Python, Pandas, NumPy, scikit-learn, Matplotlib, Seaborn, Streamlit and Plotly.

## Author

Manoj Gade
