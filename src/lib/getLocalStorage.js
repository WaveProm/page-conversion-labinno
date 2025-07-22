export const getLocalStorage = () => {
  const offlineData = localStorage.getItem("offline_data");

  if (!offlineData) return;

  const now = new Date().toISOString();
  const parsed = JSON.parse(offlineData);
  const { gclid } = parsed;

  (async () => {
    const payload = {
      gclid: gclid,
      conversion_action: "GOOGLE_ADS_OFFLINE_CONVERSION_NAME",
      conversion_date_time: now,
      conversion_value: 1,
    };

    try {
      const sheetAPI = "/api/v1.0/sheet";
      const response = await fetch(sheetAPI, {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      await response.json();
    } catch (error) {
      console.warn("failed : ", error);
    }
  })();
};
