from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd

CUTOFF = "2026-11-01"


def clean(events):
    observed = events.drop_duplicates().drop(columns="final_checkins")
    if observed["meeting_id"].duplicated().any():
        raise ValueError("Review conflicting rows for the same meeting ID.")
    observed = observed.dropna(subset=["attendance"]).copy()
    observed["attendance"] = observed["attendance"].astype(int)
    return observed.sort_values(["date", "meeting_id"])


def compare(events):
    training = events[events["date"] < CUTOFF]
    later = events[events["date"] >= CUTOFF]
    slope, intercept = np.polyfit(training["invited"], training["attendance"], 1)
    results = later[["meeting_id", "date", "attendance"]].copy()
    results["baseline"] = training["attendance"].mean()
    results["regression"] = intercept + slope * later["invited"]
    for name in ("baseline", "regression"):
        results[name + "_error"] = (results[name] - results["attendance"]).abs()
    return training, results


def save_chart(results, path):
    fig, axis = plt.subplots(figsize=(7, 4))
    for column, label, style in [
        ("attendance", "Actual / Факт", "o-"),
        ("baseline", "Baseline / Базовый прогноз", "s--"),
        ("regression", "Regression / Регрессия", "^--"),
    ]:
        axis.plot(results["date"], results[column], style, label=label)
    axis.set(xlabel="Test meeting date / Дата встречи", ylabel="Attendance, people / Посещаемость, чел.", ylim=(0, None))
    axis.legend()
    fig.tight_layout()
    fig.savefig(path, dpi=130)
    plt.close(fig)


def run(directory=Path(".")):
    events = clean(pd.read_csv(directory / "fall-club.csv"))
    training, results = compare(events)
    baseline_mae = results["baseline_error"].mean()
    model_mae = results["regression_error"].mean()
    events.to_csv(directory / "cleaned.csv", index=False)
    results.to_csv(directory / "metrics.csv", index=False, float_format="%.4f")
    save_chart(results, directory / "attendance.png")
    (directory / "recommendation.md").write_text(
        "# Recommendation\n\n"
        f"Use the baseline of {training['attendance'].mean():.1f} people as a starting point. "
        f"Its MAE was {baseline_mae:.2f} people versus {model_mae:.2f} for regression. "
        "Four held-out meetings are insufficient to generalize. Collect another month before changing the rule. "
        "No final check-in information was used for prediction.\n\n"
        "# Рекомендация\n\n"
        f"Начните с базового прогноза: {training['attendance'].mean():.1f} человека. "
        f"Его MAE — {baseline_mae:.2f} человека, у регрессии — {model_mae:.2f}. "
        "По четырём проверочным встречам рано делать вывод о будущем. Соберите данные ещё за месяц. "
        "Итоговые отметки о входе в прогнозе не использовались.\n",
        encoding="utf-8",
    )
    print(f"Cleaned rows: {len(events)} | Training: {len(training)} | Test: {len(results)}")
    print(f"Baseline MAE: {baseline_mae:.2f} people")
    print(f"Regression MAE: {model_mae:.2f} people")
    return events, results


if __name__ == "__main__":
    run()
