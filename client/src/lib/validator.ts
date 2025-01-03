import { UserLoginCredentials, UserSignUpCredentials } from "@/types/user";
import {
  VisitCheckInFormDataType,
  VisitCheckOutFormDataType,
  VisitorFormDataType,
} from "@/types/Visitor";

// Validate name (non-empty and no special characters)
export function validateName(name?: string | null): string | null {
  if (!name) return "Name is required.";

  // Allow Arabic, French, English letters, and spaces
  const namePattern =
    /^[a-zA-Z\u0600-\u06FF\u0750-\u077F\u8A00-\u8AFF\uFB50-\uFDFF\uFE70-\uFEFF\s\-']+$/;

  if (!namePattern.test(name)) {
    return "Name can only contain letters, spaces, dashes, and apostrophes.";
  }
  return null;
}

// Validate username (non-empty and no special characters)
export function validateUsername(username?: string | null): string | null {
  if (!username) return "Username is required.";
  if (/[^a-zA-Z0-9]/.test(username))
    return "Username can only contain letters and numbers.";
  return null;
}
// Validate username (non-empty and no special characters)
export function validatePassword(password?: string | null): string | null {
  if (!password) return "Password is required.";
  if (password.length < 8)
    return "Password must be at least 8 characters long.";
  return null;
}

// Validate email with regex
export function validateEmail(email: string): string | null {
  const emailPattern = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
  if (!email) return "Email is required.";
  if (!emailPattern.test(email)) return "Invalid email address.";
  return null;
}

// Validate phone number (optional, but should be digits)
export function validatePhone(phone: string): string | null {
  if (phone && !/^\d{7,10}$/.test(phone)) return "Phone number is invalid.";
  return null;
}

// Validate ID number (non-empty)
export function validateIdNumber(idNumber: string): string | null {
  if (!idNumber) return "ID number is required.";
  return null;
}

// Validate ID type (non-empty)
export function validateIdType(idType: string): string | null {
  if (!idType) return "ID type is required.";
  return null;
}

// Validate ID type (non-empty)
export function validateIdentification(indentification: {
  idType: string;
  idNumber: string;
}): { idType: string | null; idNumber: string | null } | null {
  if (!indentification)
    return {
      idNumber: "ID number is required.",
      idType: "ID type is required.",
    };
  const { idType, idNumber } = indentification;
  if (!idNumber || !idType)
    return {
      idNumber: !idNumber ? "ID number is required." : null,
      idType: !idType ? "ID type is required." : null,
    };
  return null;
}
// Validate entire visitor info
export function validateVisitor(visitor: VisitorFormDataType): {
  [key: string]: string | null;
} {
  const errors: { [key: string]: any } = {};

  errors.name = validateName(visitor?.name);
  //   errors.email =  validateEmail(visitor.contact.email);
  //   errors.phone =  validatePhone(visitor.contact.phone);
  errors.identification = validateIdentification(visitor.identification);

  return errors;
}
// validate Date
export function validateDate(date?: Date | null): string | null {
  if (!date || isNaN(new Date(date).getTime())) return "Date is required.";
  return null;
}
// validate Time
export function validateTime(time?: string | null): string | null {
  if (!time) return "Time is required.";
  return null;
}
// validate host
export function validateHost(
  host?: {
    name?: string | null;
    departement?: string | null;
  } | null
): { name: string | null; departement: string | null } | null {
  if (!host?.name)
    return {
      name: validateName(host?.name),
      departement: null,
    };
  return null;
}
// Validate entire visitor info
export function validateVisitDetails(
  visitorDetails: VisitCheckInFormDataType
): {
  [key: string]: string | null;
} {
  const errors: { [key: string]: any } = {};
  //@ts-ignore
  errors.date = validateDate(visitorDetails.date);
  errors.checkIn = validateTime(visitorDetails.checkIn);
  errors.hostId = !visitorDetails.hostId ? "Host is required." : null;
  errors.visitorId = !visitorDetails.visitorId ? "Visitor is required." : null;

  return errors;
}
// Validate entire visitor info
export function validateVisitCheckOutFormData(
  visitorDetails: VisitCheckOutFormDataType
): {
  [key: string]: string | null;
} {
  const errors: { [key: string]: any } = {};
  //@ts-ignore
  errors.checkIn = validateTime(visitorDetails.checkOut);

  return errors;
}

export function LoginCredentialsVaidator(
  userCredentials: UserLoginCredentials
) {
  const errors: { [key: string]: any } = {};

  errors.username = validateUsername(userCredentials.username);
  errors.password = validatePassword(userCredentials.password);

  return errors;
}

export function SignUpCredentialsVaidator(
  userCredentials: UserSignUpCredentials
) {
  const errors: { [key: string]: any } = {};

  errors.username = validateUsername(userCredentials.username);
  errors.password = validatePassword(userCredentials.password);
  errors.confirmPassword =
    userCredentials.password === userCredentials.confirmPassword
      ? null
      : "Passwords do not match.";
  errors.name = validateName(userCredentials.name);

  return errors;
}
