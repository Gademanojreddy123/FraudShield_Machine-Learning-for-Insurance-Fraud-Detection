# FraudShield — Presentation Slides
## Slide 1 — Title
**FraudShield: Machine Learning for Insurance Fraud Detection**  
CSD 302 — Machine Learning  
Presented by: Manoj Gade  
Individual course project

## Slide 2 — Problem statement
- Insurance fraud can cause financial losses and additional claim-processing effort.
- Objective: identify potentially fraudulent claims from claim details and customer history.
- Course problem statement: Insurance — identify potentially fraudulent insurance claims using claim details and customer history.
- Output supports prioritisation for human investigation; it does not prove fraud.

## Slide 3 — Dataset
- Dataset file: `insurance_claims.csv`
- Target column: `fraud_reported`
- Dataset source: **insert verified public dataset URL**
- Licence: **insert verified licence / terms**
- Rows, columns, class counts and retained features: **insert actual notebook output**

## Slide 4 — Data exploration and preprocessing
- Inspect shape, column types, missing values, duplicates and class balance.
- Remove exact duplicates and records without target labels.
- Impute numeric values (median) and categorical values (most frequent).
- Standardise numeric features and one-hot encode categorical features.
- Use stratified 80:20 train/test split; fit preprocessing only on training data.

## Slide 5 — Algorithms compared
- Logistic Regression: interpretable baseline classifier.
- Random Forest: ensemble of decision trees that can capture non-linear patterns.
- Compare both using the same split and appropriate classification metrics.
- Tune Random Forest with stratified 5-fold cross-validation on training data.

## Slide 6 — Evaluation
Insert the actual values from the notebook:
- Accuracy: [value]
- Precision: [value]
- Recall: [value]
- F1-score: [value]
- ROC-AUC: [value]
- Include confusion matrix and ROC curve screenshots.
Explain why recall/precision matter when fraud cases are less common.

## Slide 7 — Results and interpretation
- Best model: [state from actual held-out results]
- Why selected: [explain based on F1 / recall / precision / ROC-AUC]
- False positives: genuine claims flagged for review.
- False negatives: fraudulent claims missed by the model.
- Do not claim performance before running the notebook.

## Slide 8 — Ethics, limitations and conclusion
- Potential bias in historical claim reporting and investigation labels.
- Protect personal information and follow dataset licence terms.
- Predictions are decision-support signals; a human investigator must make claim decisions.
- Limitations: dataset size, imbalance, label quality and generalisation to new data.
- Conclusion: [write from actual experiment results].

## Viva preparation
1. Why is this a classification problem? Because the target represents two claim classes.
2. Why use stratified splitting? To preserve class proportions in train and test sets.
3. Why compare two algorithms? To justify model selection with evidence.
4. Why use precision and recall? They show the trade-off between false alarms and missed fraud.
5. What is cross-validation? Repeated train/validation folds used to estimate model performance and tune parameters.
6. Why keep a held-out test set? To estimate final performance on data not used for tuning.
7. Does a fraud prediction prove fraud? No. It is only a signal for human review.
