class Imperator {
  constructor(uuid) {
    this.uuid = uuid;
  }

  signare(event, payload = {}) {
    const data = {
      uuid: this.uuid,
      event,
      timestamp: new Date().toISOString(),
      ...payload,
    };

    fetch("/api/veritas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).catch((e) => {
      console.warn("[Tracker] Error sending to Google Sheets:", e);
    });
  }
}

export default Imperator;
