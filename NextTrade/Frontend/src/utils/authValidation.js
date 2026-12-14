const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_REGEX = /^\+?\d{10,15}$/;

export const normalizeMobile = (value = "") => value.replace(/[\s()-]/g, "").trim();

export function validateSignupFields({
  name,
  email,
  mobile,
  password,
  confirmPassword,
  agreed,
}) {
  const trimmedName = name.trim();
  const trimmedEmail = email.trim().toLowerCase();
  const normalizedMobile = normalizeMobile(mobile);

  if (!trimmedName) {
    return { field: "name", message: "Full name is required." };
  }
  if (trimmedName.length < 2) {
    return { field: "name", message: "Full name must be at least 2 characters." };
  }
  if (!trimmedEmail) {
    return { field: "email", message: "Email address is required." };
  }
  if (!EMAIL_REGEX.test(trimmedEmail)) {
    return { field: "email", message: "Please enter a valid email address." };
  }
  if (!normalizedMobile) {
    return { field: "mobile", message: "Mobile number is required." };
  }
  if (!MOBILE_REGEX.test(normalizedMobile)) {
    return {
      field: "mobile",
      message: "Please enter a valid 10 to 15 digit mobile number.",
    };
  }
  if (!password) {
    return { field: "password", message: "Password is required." };
  }
  if (!password.trim() || password.length < 6) {
    return { field: "password", message: "Password must be at least 6 characters." };
  }
  if (!confirmPassword) {
    return { field: "confirmPassword", message: "Please confirm your password." };
  }
  if (password !== confirmPassword) {
    return { field: "confirmPassword", message: "Passwords do not match." };
  }
  if (!agreed) {
    return {
      field: "agreed",
      message: "You must accept the Terms & Privacy Policy.",
    };
  }

  return null;
}

export function validateLoginFields({ email, password }) {
  const trimmedEmail = email.trim().toLowerCase();

  if (!trimmedEmail) {
    return { field: "email", message: "Please enter your email address." };
  }
  if (!EMAIL_REGEX.test(trimmedEmail)) {
    return { field: "email", message: "Please enter a valid email address." };
  }
  if (!password) {
    return { field: "password", message: "Please enter your password." };
  }
  if (!password.trim() || password.length < 6) {
    return { field: "password", message: "Password must be at least 6 characters." };
  }

  return null;
}
