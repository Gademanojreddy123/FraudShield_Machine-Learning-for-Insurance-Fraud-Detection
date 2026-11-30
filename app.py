import streamlit as st
import pandas as pd
import numpy as np
import plotly.express as px
import plotly.graph_objects as go

from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.impute import SimpleImputer
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, f1_score,
    roc_auc_score, confusion_matrix, classification_report,
    roc_curve
)

st.set_page_config(
    page_title="FraudShield | Insurance Fraud Detection",
    page_icon="🛡️",
    layout="wide"
)

st.markdown("""
<style>
.main {background-color: #f7f9fc;}
.block-container {padding-top: 1.5rem;}
[data-testid="stMetric"] {
    background: white; padding: 16px; border-radius: 12px;
    border: 1px solid #e8edf4;
}
</style>
""", unsafe_allow_html=True)

st.title("🛡️ FraudShield")
st.caption("Machine Learning-Based Insurance Claim Fraud Detection")
st.markdown(
    "Upload an insurance claims CSV, explore the data, train a model, "
    "review its performance, and score individual claims."
)

with st.sidebar:
    st.header("Project controls")
    uploaded = st.file_uploader("Upload insurance claims CSV", type=["csv"])
    st.info("Your CSV is processed in this app session. Do not upload real "
            "personal or confidential customer data to a public deployment.")
    test_size = st.slider("Test data (%)", 10, 40, 20, 5) / 100
    trees = st.slider("Random Forest trees", 100, 500, 200, 50)
    threshold = st.slider("Fraud probability threshold", 0.10, 0.90, 0.50, 0.05)

if uploaded is None:
    st.warning("Upload your insurance_claims.csv file using the sidebar to begin.")
    st.subheader("Project workflow")
    st.write("1. Upload data  →  2. Inspect and clean  →  3. Train model  →  "
             "4. Evaluate  →  5. Predict claims")
    st.stop()

try:
    raw_df = pd.read_csv(uploaded)
except Exception as exc:
    st.error(f"Could not read this CSV: {exc}")
    st.stop()

if raw_df.empty:
    st.error("The uploaded CSV has no rows.")
    st.stop()

df = raw_df.copy()
df.columns = [str(c).strip() for c in df.columns]
st.success(f"Dataset loaded: {len(df):,} rows × {len(df.columns)} columns")

tab_data, tab_dashboard, tab_model, tab_predict = st.tabs(
    ["📁 Dataset", "📊 Dashboard", "🤖 Model & Evaluation", "🔎 Predict Claim"]
)

with tab_data:
    st.subheader("Dataset overview")
    c1, c2, c3 = st.columns(3)
    c1.metric("Rows", f"{len(df):,}")
    c2.metric("Columns", f"{len(df.columns):,}")
    c3.metric("Duplicate rows", f"{int(df.duplicated().sum()):,}")
    st.dataframe(df.head(100), use_container_width=True)
    missing = df.isna().sum().sort_values(ascending=False)
    missing = missing[missing > 0]
    st.subheader("Missing values")
    if missing.empty:
        st.write("No missing values found.")
    else:
        st.dataframe(missing.rename("Missing count").to_frame(),
                     use_container_width=True)
        fig_missing = px.bar(
            missing.reset_index(), x="index", y="Missing count",
            labels={"index": "Column"}, title="Missing values by column"
        )
        st.plotly_chart(fig_missing, use_container_width=True)

    st.subheader("Column types")
    types_df = pd.DataFrame({
        "Column": df.columns,
        "Data type": [str(t) for t in df.dtypes],
        "Unique values": [df[c].nunique(dropna=True) for c in df.columns]
    })
    st.dataframe(types_df, use_container_width=True)

# Pick a target. Common target names are suggested but user can choose another.
common_targets = [
    c for c in df.columns
    if c.lower() in ["fraud_reported", "fraud", "is_fraud",
                     "fraud_found_p", "fraudulent", "fraud_status"]
]
default_target = common_targets[0] if common_targets else df.columns[-1]

with st.sidebar:
    target_col = st.selectbox(
        "Target / label column",
        options=list(df.columns),
        index=list(df.columns).index(default_target)
    )

# Prepare a clean copy for EDA
eda_df = df.copy()
for col in eda_df.select_dtypes(include="object").columns:
    eda_df[col] = eda_df[col].astype(str).replace("nan", np.nan)

with tab_dashboard:
    st.subheader("Insurance claims dashboard")
    st.caption("Charts use the uploaded data. Choose filters to explore claim patterns.")
    filter_cols = [
        c for c in ["region", "policy_type", "incident_type", "incident_severity"]
        if c in df.columns
    ]
    filtered = df.copy()
    filter_widgets = st.columns(min(3, max(1, len(filter_cols))))
    for i, col in enumerate(filter_cols[:3]):
        values = ["All"] + sorted(df[col].dropna().astype(str).unique().tolist())
        selected = filter_widgets[i].selectbox(f"Filter: {col}", values, key=f"filter_{col}")
        if selected != "All":
            filtered = filtered[filtered[col].astype(str) == selected]

    total_rows = len(filtered)
    k1, k2, k3 = st.columns(3)
    k1.metric("Claims in view", f"{total_rows:,}")
    k2.metric("Columns", f"{len(df.columns):,}")
    k3.metric("Duplicate rows in view", f"{int(filtered.duplicated().sum()):,}")

    if target_col in filtered.columns:
        status_counts = filtered[target_col].astype(str).value_counts().reset_index()
        status_counts.columns = ["Claim status", "Count"]
        fig = px.pie(status_counts, names="Claim status", values="Count",
                     hole=0.45, title=f"Distribution of {target_col}")
        st.plotly_chart(fig, use_container_width=True)

    numeric_cols = filtered.select_dtypes(include=np.number).columns.tolist()
    numeric_cols = [c for c in numeric_cols if c != target_col]
    if numeric_cols:
        amount_candidates = [
            c for c in numeric_cols
            if any(word in c.lower() for word in ["claim", "amount", "premium", "loss"])
        ]
        amount_col = st.selectbox(
            "Numeric field to analyze",
            amount_candidates or numeric_cols,
            key="amount_col"
        )
        if target_col in filtered.columns:
            fig2 = px.histogram(
                filtered, x=amount_col, color=target_col.astype(str)
                if False else target_col, barmode="overlay",
                title=f"{amount_col} distribution by {target_col}"
            )
        else:
            fig2 = px.histogram(filtered, x=amount_col, title=f"{amount_col} distribution")
        st.plotly_chart(fig2, use_container_width=True)

    if len(numeric_cols) >= 2:
        x_col = st.selectbox("X axis", numeric_cols, key="x_axis")
        y_col = st.selectbox("Y axis", [c for c in numeric_cols if c != x_col],
                             key="y_axis")
        color_col = target_col if target_col in filtered.columns else None
        fig3 = px.scatter(filtered, x=x_col, y=y_col, color=color_col,
                          title=f"{y_col} vs {x_col}")
        st.plotly_chart(fig3, use_container_width=True)

# Model training: binary classification, target's positive class selected by user.
with tab_model:
    st.subheader("Train and evaluate fraud detection model")
    target_values = df[target_col].dropna().unique().tolist()
    if len(target_values) != 2:
        st.error(
            f"The selected target '{target_col}' has {len(target_values)} distinct "
            "non-missing values. This app currently trains a binary classifier. "
            "Choose a target with exactly two classes (for example, fraud_reported)."
        )
        st.stop()

    positive_class = st.selectbox(
        "Which target value means FRAUD?",
        options=target_values,
        index=(target_values.index(1) if 1 in target_values else
               target_values.index("Y") if "Y" in target_values else
               target_values.index("Yes") if "Yes" in target_values else 1)
    )

    # Remove duplicate records and rows with missing target.
    model_df = df.drop_duplicates().dropna(subset=[target_col]).copy()
    y_binary = (model_df[target_col] == positive_class).astype(int)
    X_all = model_df.drop(columns=[target_col])

    # Drop likely identifiers/free-text name fields to reduce memorization.
    auto_drop = [
        c for c in X_all.columns
        if any(term in c.lower() for term in
               ["customer_name", "policy_id", "claim_id", "email", "phone", "address"])
    ]
    drop_cols = st.multiselect(
        "Columns to exclude from training (IDs / personal fields)",
        options=list(X_all.columns),
        default=auto_drop
    )
    X_all = X_all.drop(columns=drop_cols, errors="ignore")

    if X_all.shape[1] == 0:
        st.error("No predictor columns remain. Keep at least one feature.")
        st.stop()

    class_counts = y_binary.value_counts()
    if len(class_counts) != 2 or class_counts.min() < 2:
        st.error("Each class needs at least two records for a stratified train/test split.")
        st.stop()

    numeric_features = X_all.select_dtypes(include=np.number).columns.tolist()
    categorical_features = X_all.select_dtypes(
        include=["object", "category", "bool"]
    ).columns.tolist()

    # Treat any remaining unusual data types as categorical text.
    for col in X_all.columns:
        if col not in numeric_features and col not in categorical_features:
            X_all[col] = X_all[col].astype(str)
            categorical_features.append(col)

    numeric_pipe = Pipeline([
        ("imputer", SimpleImputer(strategy="median")),
        ("scaler", StandardScaler())
    ])
    categorical_pipe = Pipeline([
        ("imputer", SimpleImputer(strategy="most_frequent")),
        ("encoder", OneHotEncoder(handle_unknown="ignore"))
    ])
    transformers = []
    if numeric_features:
        transformers.append(("num", numeric_pipe, numeric_features))
    if categorical_features:
        transformers.append(("cat", categorical_pipe, categorical_features))
    preprocessor = ColumnTransformer(transformers=transformers)

    stratify_arg = y_binary if class_counts.min() >= 2 else None
    X_train, X_test, y_train, y_test = train_test_split(
        X_all, y_binary, test_size=test_size, random_state=42,
        stratify=stratify_arg
    )

    model = Pipeline([
        ("preprocess", preprocessor),
        ("classifier", RandomForestClassifier(
            n_estimators=trees,
            class_weight="balanced",
            random_state=42,
            min_samples_leaf=2
        ))
    ])

    with st.spinner("Training Random Forest model..."):
        model.fit(X_train, y_train)
        probabilities = model.predict_proba(X_test)[:, 1]
        predictions = (probabilities >= threshold).astype(int)

    st.success("Model training completed.")
    accuracy = accuracy_score(y_test, predictions)
    precision = precision_score(y_test, predictions, zero_division=0)
    recall = recall_score(y_test, predictions, zero_division=0)
    f1 = f1_score(y_test, predictions, zero_division=0)
    auc = roc_auc_score(y_test, probabilities) if len(np.unique(y_test)) == 2 else np.nan

    m1, m2, m3, m4, m5 = st.columns(5)
    m1.metric("Accuracy", f"{accuracy:.1%}")
    m2.metric("Precision", f"{precision:.1%}")
    m3.metric("Recall", f"{recall:.1%}")
    m4.metric("F1-score", f"{f1:.1%}")
    m5.metric("ROC-AUC", f"{auc:.3f}" if np.isfinite(auc) else "N/A")

    cm = confusion_matrix(y_test, predictions, labels=[0, 1])
    fig_cm = px.imshow(
        cm, text_auto=True, x=["Predicted genuine", "Predicted fraud"],
        y=["Actual genuine", "Actual fraud"], color_continuous_scale="Blues",
        title="Confusion matrix"
    )
    st.plotly_chart(fig_cm, use_container_width=True)

    report = classification_report(
        y_test, predictions, target_names=["Genuine", "Fraud"],
        output_dict=True, zero_division=0
    )
    st.subheader("Classification report")
    st.dataframe(pd.DataFrame(report).transpose(), use_container_width=True)

    fpr, tpr, _ = roc_curve(y_test, probabilities)
    fig_roc = go.Figure()
    fig_roc.add_trace(go.Scatter(x=fpr, y=tpr, mode="lines", name=f"ROC (AUC {auc:.3f})"))
    fig_roc.add_trace(go.Scatter(x=[0, 1], y=[0, 1], mode="lines",
                                 name="Random baseline", line=dict(dash="dash")))
    fig_roc.update_layout(title="ROC curve", xaxis_title="False positive rate",
                          yaxis_title="True positive rate")
    st.plotly_chart(fig_roc, use_container_width=True)

    st.session_state["fraudshield_model"] = model
    st.session_state["fraudshield_features"] = list(X_all.columns)
    st.session_state["fraudshield_positive_class"] = positive_class
    st.session_state["fraudshield_target"] = target_col
    st.session_state["fraudshield_threshold"] = threshold
    st.session_state["fraudshield_test_rows"] = X_test.copy()
    st.session_state["fraudshield_test_actual"] = y_test.copy()
    st.session_state["fraudshield_test_prob"] = probabilities
    st.session_state["fraudshield_test_pred"] = predictions

    st.download_button(
        "Download test-set predictions",
        data=pd.DataFrame({
            "actual_fraud": y_test.to_numpy(),
            "predicted_fraud": predictions,
            "fraud_probability": probabilities
        }).to_csv(index=False).encode("utf-8"),
        file_name="FraudShield_test_predictions.csv",
        mime="text/csv"
    )

with tab_predict:
    st.subheader("Predict an individual insurance claim")
    if "fraudshield_model" not in st.session_state:
        st.info("First train the model in the 'Model & Evaluation' tab.")
    else:
        saved_model = st.session_state["fraudshield_model"]
        saved_features = st.session_state["fraudshield_features"]
        saved_positive = st.session_state["fraudshield_positive_class"]
        saved_target = st.session_state["fraudshield_target"]
        saved_threshold = st.session_state["fraudshield_threshold"]

        st.write("Enter claim details. Leave fields blank to use the training-data median or most common value.")
        input_values = {}
        for col in saved_features:
            if col in df.columns and pd.api.types.is_numeric_dtype(df[col]):
                med = pd.to_numeric(df[col], errors="coerce").median()
                default_val = float(med) if pd.notna(med) else 0.0
                input_values[col] = st.number_input(
                    col, value=default_val, key=f"predict_{col}"
                )
            else:
                options = (
                    sorted(df[col].dropna().astype(str).unique().tolist())
                    if col in df.columns else []
                )
                if options:
                    input_values[col] = st.selectbox(
                        col, options, key=f"predict_{col}"
                    )
                else:
                    input_values[col] = st.text_input(col, key=f"predict_{col}")

        if st.button("🔍 Analyze claim", type="primary"):
            input_df = pd.DataFrame([input_values], columns=saved_features)
            prob = float(saved_model.predict_proba(input_df)[0, 1])
            is_fraud = prob >= saved_threshold
            st.metric("Estimated fraud probability", f"{prob:.1%}")
            if is_fraud:
                st.error("⚠️ Potential fraud — send this claim for human review.")
            else:
                st.success("Claim predicted as likely genuine.")
            st.caption(
                "This is a model risk score, not proof of fraud and not an "
                "automatic claim rejection. A trained investigator should review it."
            )

st.divider()
st.caption("FraudShield is an academic decision-support prototype. Validate on "
           "representative external data before any operational use.")
