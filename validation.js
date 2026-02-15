function validateUUID(value) {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(value);
}

function validateText(value) {
  if (!value) return false;
  return value.length <= 120;
}

module.exports = { validateUUID, validateText };
