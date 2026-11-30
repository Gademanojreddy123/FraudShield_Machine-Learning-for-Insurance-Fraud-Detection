# FraudShield – Machine Learning for Insurance Fraud Detection

FraudShield is an academic decision-support application that explores insurance claims and estimates which claims may require further fraud investigation. It uses a Random Forest classifier and an interactive Streamlit interface.

## Features

- Upload an insurance claims CSV file.
- Inspect rows, columns, missing values and duplicate records.
- Explore claim distributions and numeric claim patterns with interactive Plotly charts.
- Select the target column and identify which of its two values represents fraud.
- Preprocess numeric and categorical features using imputation, scaling and one-hot encoding.
- Train a Random Forest classifier with a stratified train/test split.
- Review accuracy, precision, recall, F1-score, ROC-AUC, confusion matrix and ROC curve.
- Score an individual claim and download test-set predictions.

## Dataset

The dataset is **not included** in this repository. Upload your own CSV in the app. For the current project dataset, select `fraud_reported` as the target column when prompted and choose the value that means fraud (for example, `1` or `Y`).

The app supports a binary target with exactly two classes. It automatically detects numeric and categorical predictor columns. Review the columns excluded from training, especially identifiers and personal information.

## Run locally

1. Install Python 3.10 or later.
2. Clone this repository:
   ```bash
   git clone https://github.com/Gademanojreddy123/FraudShield_Machine-Learning-for-Insurance-Fraud-Detection.git
   cd FraudShield_Machine-Learning-for-Insurance-Fraud-Detection
   ```
3. (Recommended) Create and activate a virtual environment.
4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
5. Start the app:
   ```bash
   streamlit run app.py
   ```
6. Open the local URL shown in the terminal and upload your CSV file.

## Deploy on Streamlit Community Cloud

1. Sign in to Streamlit Community Cloud using GitHub.
2. Create a new app and select this repository.
3. Set the branch to `main` and the main file path to `app.py`.
4. Deploy. The dependencies are listed in `requirements.txt`.
5. Upload the dataset through the running app. Do not commit private customer data to a public repository.

## Important notes

- The application is a learning prototype and a decision-support tool, not a production fraud adjudication system.
- A model prediction is not proof of fraud. Human investigation is required before any claim decision.
- Accuracy alone is not sufficient, especially when fraud cases are rare. Review precision, recall, F1-score, ROC-AUC and the confusion matrix.
- Use representative, appropriately licensed data. Remove or protect personal information and do not upload confidential customer data to a public deployment.
- The model's performance depends on the dataset, target labels, data quality and train/test split. Results are not guaranteed.

## Technology

Python · Pandas · NumPy · Scikit-learn · Streamlit · Plotly

## Author

Manoj Gade
