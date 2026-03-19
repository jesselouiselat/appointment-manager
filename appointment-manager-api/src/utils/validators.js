export function validateDate(date) {
  const today = new Date();
  const twoDaysLater = new Date().setDate(today.getDate() + 2);

  const inputDate = new Date(date);

  if (inputDate > twoDaysLater) {
    return "Invalid date. Must be within 2 days from today.";
  }
  return null;
}

export function validateContactNumber(contactNumber) {
  const isLongFormat =
    contactNumber.startsWith("+639") && contactNumber.length === 13;
  const isShortFormat =
    contactNumber.startsWith("09") && contactNumber.length === 11;

  if (!isLongFormat && !isShortFormat) {
    return "Invalid phone number. Please use the format +639********* or 09*********";
  }
  return null;
}
