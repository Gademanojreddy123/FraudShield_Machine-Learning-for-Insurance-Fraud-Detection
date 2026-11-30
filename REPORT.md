# FraudShield — Machine Learning for Insurance Fraud Detection
## CSD 302 Course Project Report

**Student:** Manoj Gade  
**Project type:** Individual project  
**Problem statement:** Identify potentially fraudulent insurance claims using claim details and customer history (course problem statement 22).

## 1. Problem framing
Insurance fraud can cause financial losses and increase claim-processing costs. FraudShield is a machine-learning decision-support prototype that classifies claims as genuine or potentially fraudulent so that suspicious cases can be prioritised for human review. The model output is not proof of fraud and must not automatically reject a claim.

## 2. Dataset description
- **File used:** `insurance_claims.csv` (upload the exact file used for the final run).
- **Target:** `fraud_reported` (confirm the dataset's exact target labels).
- **Source URL:** **To be completed by the student with the verified public dataset page.**
- **Licence / usage terms:** **To be checked and recorded before submission.**
- **Rows and columns:** Record the values printed by the notebook after loading and cleaning.
- **Features:** Claim/customer/policy fields present in the selected CSV. List the final retained features after reviewing identifiers and sensitive fields.

The course guideline requires a publicly available dataset or a documented synthetic dataset. Do not submit this report until the dataset source and licence have been verified and recorded.

## 3. Methodology
1. Load the CSV and inspect its shape, columns, data types and target distribution.
2. Remove exact duplicate rows and rows with missing target labels.
3. Inspect missing values and numeric relationships. Extreme values are inspected rather than automatically deleted because they may contain useful claim information.
4. Separate predictors and target; exclude direct identifiers where appropriate.
5. Use a stratified 80:20 train/test split.
6. Impute missing numeric values with the median and categorical values with the most frequent value. Standardise numeric fields and one-hot encode categorical fields inside a scikit-learn pipeline.
7. Compare Logistic Regression and Random Forest using the same held-out test set.
8. Tune Random Forest parameters using stratified 5-fold cross-validation on the training set only.
9. Evaluate the selected model once on the held-out test set.

## 4. Models and evaluation
The notebook reports accuracy, precision, recall, F1-score, ROC-AUC, classification report, confusion matrix and ROC curve. Because fraud labels may be imbalanced, precision, recall and F1-score are especially important; accuracy alone is not sufficient.

**Insert actual results after running the notebook:**

| Model | Accuracy | Precision | Recall | F1 | ROC-AUC |
|---|---:|---:|---:|---:|---:|
| Logistic Regression | [run notebook] | [run notebook] | [run notebook] | [run notebook] | [run notebook] |
| Random Forest (initial) | [run notebook] | [run notebook] | [run notebook] | [run notebook] | [run notebook] |
| Random Forest (tuned) | [run notebook] | [run notebook] | [run notebook] | [run notebook] | [run notebook] |

Do not invent or copy example metrics. Use the outputs from your own run. Explain the selected model using the metric that best matches the project objective and discuss the false-positive/false-negative trade-off.

## 5. Results and discussion
**Complete after execution.** State which model performed best on the held-out data, quote its actual metrics, and explain what the confusion matrix means for genuine and fraudulent claims. Discuss whether the model misses fraud cases or flags genuine claims for extra investigation.

## 6. Ethics and privacy
- Historical fraud labels may reflect differences in investigation, reporting and customer groups, creating bias.
- Evaluate errors across relevant groups only where lawful and appropriate; investigate disparities rather than assuming fairness.
- Remove or protect names, policy identifiers and other personal information. Respect the dataset licence and do not publish private customer data.
- Treat predictions as risk indicators for human review, not final decisions.
- Protect the deployed app and uploaded data; avoid public hosting of sensitive records.

## 7. Limitations
The model's results depend on dataset size, class balance, feature quality, label reliability and how representative the test data is. A random hold-out split does not guarantee performance on future claims. External validation, monitoring and human review would be required before operational use.

## 8. Conclusion
FraudShield implements a complete supervised-learning workflow for insurance-claim fraud detection, including preprocessing, model comparison, cross-validation, hyperparameter tuning and held-out evaluation. The final conclusion must be based on the actual notebook results, not assumed performance.

## References
- CSD 302 — Machine Learning, Course Project Problem Statements & Guidelines.
- Dataset source: **add verified dataset URL, publisher and licence**.
- Scikit-learn documentation: https://scikit-learn.org/stable/
- Streamlit documentation: https://docs.streamlit.io/
