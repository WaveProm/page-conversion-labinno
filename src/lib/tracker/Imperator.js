class Imperator {
  constructor(uuid) {
    this.uuid = uuid;
  }

  mark(event, payload = {}) {
    const data = {
      uuid: this.uuid,
      event,
      timestamp: new Date().toISOString(),
      ...payload,
    };

    console.log("[Tracker] Event logged:", data);

    fetch("/api/sheet", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).catch((err) => {
      console.warn("[Tracker] Error sending to Google Sheets:", err);
    });
  }
}

export default Imperator;
