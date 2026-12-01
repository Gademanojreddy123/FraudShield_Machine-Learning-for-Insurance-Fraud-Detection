# FraudShield — Machine Learning for Insurance Fraud Detection

FraudShield is a CSD 302 machine-learning project that uses supervised learning to identify potentially fraudulent insurance claims from claim details and customer/policy information. It is an academic decision-support prototype: a prediction is a risk signal for human review, not proof of fraud.

## Repository files

| File | Purpose |
|---|---|
| `FraudShield_CSD302_Project.ipynb` | Main Google Colab/Jupyter notebook, divided into step-by-step cells |
| `data/insurance_claims.csv` | Dataset used by the project (1,000 rows, 39 columns) |
| `requirements.txt` | Python libraries required to run the notebook locally |
| `.gitignore` | Ignores local environments, caches and secrets |

## Machine-learning approach

This is a **supervised binary-classification** problem:

- Class 0: genuine insurance claim
- Class 1: potentially fraudulent insurance claim

The notebook:
1. Loads the included CSV from the repository (or GitHub raw URL) and uses KaggleHub as a fallback; checks the expected `fraud_reported` target column.
2. Inspects the data, removes exact duplicate records and rows without a target label.
3. Separates predictors from the target and excludes common direct identifiers and completely empty columns.
4. Splits data into stratified training and test sets.
5. Uses pipelines to impute missing values, scale numeric features and one-hot encode categorical features.
6. Trains and compares Logistic Regression and Random Forest classifiers.
7. Tunes Random Forest with up to stratified 3-fold cross-validation using training data only.
8. Evaluates the selected model on held-out test data using precision, recall, F1-score, accuracy, ROC-AUC, a confusion matrix and ROC curve.
9. Displays Random Forest feature importance for interpretation.

## Dataset

The repository includes `data/insurance_claims.csv` (1,000 claim records and 39 columns). The target column is `fraud_reported` (`Y` = potentially fraudulent, `N` = genuine); this copy contains 247 `Y` and 753 `N` labels. The notebook loads the CSV from the local `data/` folder when available, then tries the GitHub raw file for Colab, and uses KaggleHub as a fallback.

Dataset page: https://www.kaggle.com/datasets/buntyshah/auto-insurance-claims-data

Before submitting the project, verify the dataset's current licence/usage terms and follow your course requirements. Do not upload private customer information to a public repository.

## Run in Google Colab

1. Open `FraudShield_CSD302_Project.ipynb` on GitHub.
2. Open the notebook in Google Colab (or download it and upload it to Colab).
3. Click **Connect** in the top-right corner and wait until the runtime is connected.
4. Run the cells from top to bottom. The first setup cell installs KaggleHub if it is missing.
5. The notebook loads `data/insurance_claims.csv` from the repository automatically (or retrieves it from GitHub in Colab). Check the target labels and review the evaluation metrics and plots.

## Run locally

Use Python 3.10 or later.

```bash
git clone https://github.com/Gademanojreddy123/FraudShield_Machine-Learning-for-Insurance-Fraud-Detection.git
cd FraudShield_Machine-Learning-for-Insurance-Fraud-Detection
python -m venv .venv
# Windows
.venv\\Scripts\\activate
# macOS/Linux
source .venv/bin/activate
pip install -r requirements.txt
jupyter notebook FraudShield_CSD302_Project.ipynb
```

## Local Flask Dashboard

Open the FraudShield dashboard locally while the Flask app is running:

[Open FraudShield Dashboard](http://127.0.0.1:5000/overview)

> Note: This is a localhost link. It is accessible only on the computer running the Flask application and is not a public deployment URL.

## Evaluation and responsible use

Fraud datasets may be imbalanced, so accuracy alone is not enough. Pay close attention to fraud-class precision, recall and F1-score, and interpret false positives and false negatives. Model performance must be reported from an actual run on the selected dataset; no results are assumed here.

This is a classroom prototype, not a production fraud-detection system. Historical labels can contain bias, and performance may not generalise to future claims. Protect personal information, follow dataset terms, validate the model on representative data and require human review before any real-world decision.

## Technology

Python, Pandas, NumPy, scikit-learn, Matplotlib, Seaborn, KaggleHub and Jupyter/Google Colab.

## Author

Manoj Gade
