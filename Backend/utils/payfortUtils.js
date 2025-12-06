const crypto = require("crypto");

function generateShaSignature(data, requestKey) {
  // Sort parameters alphabetically
  const sortedKeys = Object.keys(data).sort();
  let signString = "";
  sortedKeys.forEach((key) => {
    signString += `${key}=${data[key]}`;
  });
  return crypto
    .createHash("sha256")
    .update(requestKey + signString + requestKey)
    .digest("hex");
}

module.exports = { generateShaSignature };