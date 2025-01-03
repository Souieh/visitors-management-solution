// employeeInfoValidator.js
import {
  isValidAddress,
  isValidBirthDate,
  isValidEmployeeUsername,
  isValidFirstName,
  isValidLastName,
  isValidPassword,
} from "./validators.js";

module.exports = async function validateEmployeeInfo(employee, keys) {
  const validationResult = {
    isValid: true,
    messages: [],
  };

  // Validation functions
  const validateField = async (field, validator) => {
    const fieldResult = await validator(employee[field]);
    validationResult.isValid = validationResult.isValid && fieldResult.isValid;
    if (!fieldResult.isValid)
      validationResult.messages.push(`${field}: ${fieldResult.message}`);
  };

  // Validate each field
  await Promise.all(
    [
      //+++++
      //   { key: "email", r: validateField("email", isValidEmail) },

      //  { key: "username", r: validateField("username", isValidUsername) },

      //  { key: "password", r: validateField("password", isValidPassword) },
      //++++++

      { key: "firstName", r: validateField("firstName", isValidFirstName) },

      { key: "familyName", r: validateField("familyName", isValidLastName) },

      { key: "birthDate", r: validateField("birthDate", isValidBirthDate) },

      { key: "address", r: validateField("address", isValidAddress) },
    ]
      .filter((i) => !keys || keys.indexOf(i.key) >= 0)
      .map((i) => i.r)
  );
  return validationResult;
};
module.exports = async function validateEmployeeAccessCredentials(
  employee,
  keys
) {
  const validationResult = {
    isValid: true,
    messages: [],
  };

  // Validation functions
  const validateField = async (field, validator) => {
    const fieldResult = await validator(employee[field]);
    validationResult.isValid = validationResult.isValid && fieldResult.isValid;
    if (!fieldResult.isValid)
      validationResult.messages.push(`${field}: ${fieldResult.message}`);
  };

  // Validate each field
  await Promise.all(
    [
      //+++++
      //   { key: "email", r: validateField("email", isValidEmail) },

      {
        key: "username",
        r: validateField("username", isValidEmployeeUsername),
      },

      { key: "password", r: validateField("password", isValidPassword) },
    ]
      .filter((i) => !keys || keys.indexOf(i.key) >= 0)
      .map((i) => i.r)
  );
  return validationResult;
};

export default {
  validateEmployeeInfo,
  validateEmployeeAccessCredentials,
};
