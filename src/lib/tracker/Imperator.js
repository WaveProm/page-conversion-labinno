import dayjs from "dayjs";

class Imperator {
  constructor(uuid) {
    this.uuid = uuid;
  }

  signare(event, payload = {}) {
    const data = {
      uuid: this.uuid,
      event,
      timestamp: dayjs().format(),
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
