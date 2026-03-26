const TYPES = ["INFO", "WARN", "ERROR"];
const SERVICES = [
  "auth-service",
  "payment-service",
  "api-gateway",
  "notification-service",
  "user-service",
];

const STATUSES = ["success", "failure"];

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomMessage(type) {
  const messages = {
    INFO: [
      "Request completed",
      "User login successful",
      "Data fetched successfully",
    ],
    WARN: [
      "Slow response detected",
      "Retry attempt triggered",
      "Deprecated API usage",
    ],
    ERROR: [
      "Database connection failed",
      "Unhandled exception occurred",
      "Timeout error",
    ],
  };

  return randomItem(messages[type]);
}

export function generateDataset(count = 10000) {
  const data = [];

  const now = Date.now();

  for (let i = 0; i < count; i++) {
    const type = randomItem(TYPES);

    data.push({
      id: `evt_${i}`,

      timestamp: now - Math.floor(Math.random() * 100000000),

      type,

      service: randomItem(SERVICES),

      message: randomMessage(type),

      user: `user_${Math.floor(Math.random() * 5000)}`,

      duration: Math.floor(Math.random() * 2000),

      status: randomItem(STATUSES),
    });
  }

  return data;
}
