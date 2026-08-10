import type { ClosureAssessment } from "./decay-detector.ts";

export interface AlertPayload {
  text: string;
  blocks?: unknown[];
}

// 콘솔 + (설정 시) Slack webhook으로 알림
export async function processAlerts(
  assessments: ClosureAssessment[],
  slackWebhookUrl?: string,
): Promise<void> {
  const attention = assessments.filter((a) => a.severity !== "ok");

  const lines = attention.map((a) => {
    const label =
      a.severity === "closed" ? "🚫 폐업" : a.severity === "closure_suspected" ? "⚠️ 폐업 의심" : "📌 갱신 필요";
    return `${label} ${a.entity_id} — ${a.reasons.join(", ")}`;
  });

  if (lines.length === 0) {
    console.log("[monitor] No attention needed.");
    return;
  }

  const text = lines.join("\n");
  console.log(`[monitor] Attention (${attention.length}):\n${text}`);

  if (slackWebhookUrl) {
    try {
      const payload: AlertPayload = { text };
      await fetch(slackWebhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      console.log("[monitor] Slack alert sent.");
    } catch (err) {
      console.error("[monitor] Slack send failed:", err);
    }
  } else {
    console.log("[monitor] SLACK_WEBHOOK_URL not set — alert logged to console only.");
  }
}
