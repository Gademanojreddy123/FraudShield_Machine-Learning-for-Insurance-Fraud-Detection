# FraudShield — Machine Learning for Insurance Fraud Detection

FraudShield is a CSD 302 machine-learning project that uses supervised learning to identify potentially fraudulent insurance claims from claim details and customer/policy information. It is an academic decision-support prototype: a prediction is a risk signal for human review, not proof of fraud.

## Repository files

| File | Purpose |
|---|---|
| `FraudShield_CSD302_Project.ipynb` | Main Google Colab/Jupyter notebook, divided into step-by-step cells |
| `requirements.txt` | Python libraries required to run the notebook locally |
| `.gitignore` | Ignores local environments, caches and secrets |

## Machine-learning approach

This is a **supervised binary-classification** problem:

- Class 0: genuine insurance claim
- Class 1: potentially fraudulent insurance claim

The notebook:
1. Loads and inspects the labelled insurance-claims CSV.
2. Removes exact duplicate records and rows without a target label.
3. Separates predictors from the target and excludes common direct identifiers.
4. Splits data into stratified training and test sets.
5. Uses pipelines to impute missing values, scale numeric features and one-hot encode categorical features.
6. Trains and compares Logistic Regression and Random Forest classifiers.
7. Tunes Random Forest with stratified 5-fold cross-validation using training data only.
8. Evaluates the selected model on held-out test data using precision, recall, F1-score, accuracy, ROC-AUC, a confusion matrix and ROC curve.
9. Displays Random Forest feature importance for interpretation.

## Dataset

The dataset is not included in this repository. Upload your CSV when the notebook prompts you.

The notebook expects the target column to be named `fraud_reported`. If your dataset uses another target column, change the `TARGET` variable near the top of the notebook. Confirm that the positive label really means fraud before running the model.

Before submitting the project, record the exact dataset source and licence/usage terms required by your course. Do not claim a source or licence you have not verified, and do not upload private customer information to a public repository.

## Run in Google Colab

1. Open `FraudShield_CSD302_Project.ipynb` on GitHub.
2. Open the notebook in Google Colab (or download it and upload it to Colab).
3. Run each cell from top to bottom. The notebook includes separate cells for setup, data upload, exploration, cleaning, preprocessing, training, evaluation and prediction.
4. Upload your insurance claims CSV when prompted.
5. Check the target labels and review the evaluation metrics and plots.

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

## Evaluation and responsible use

Fraud datasets may be imbalanced, so accuracy alone is not enough. Pay close attention to fraud-class precision, recall and F1-score, and interpret false positives and false negatives. Model performance must be reported from an actual run on the selected dataset; no results are assumed here.

This is a classroom prototype, not a production fraud-detection system. Historical labels can contain bias, and performance may not generalise to future claims. Protect personal information, follow dataset terms, validate the model on representative data and require human review before any real-world decision.

## Technology

Python, Pandas, NumPy, scikit-learn, Matplotlib, Seaborn and Jupyter/Google Colab.

## Author

Manoj Gade
