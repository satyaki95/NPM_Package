const Joi = require("joi");

class StudentValidation {
  static createStudent = Joi.object({
    name: Joi.string().trim().max(50).min(3).required().messages({
      "string.empty": "Name is required",
      "any.required": "Name is required",
    }),
    email: Joi.string()
      .email({
        minDomainSegments: 2,
        tlds: { allow: ["com", "net", "in"] },
      })
      .required()
      .messages({
        "string.empty": "email is required",
        "any.required": "email is required",
      }),
    phone: Joi.number().required().messages({
      "number.base": "phone must be a number",
      "any.required": "phone is required",
    }),
    city: Joi.string().trim().required().messages({
      "string.empty": "city is required",
      "any.required": "city is required",
    }),
  });

  static updateUpdate = Joi.object({
    name: Joi.string().trim().required().messages({
      "string.empty": "Name is required",
      "any.required": "Name is required",
    }),
    email: Joi.string()
      .email({
        minDomainSegments: 2,
        tlds: { allow: ["com", "net", "in"] },
      })
      .messages({
        "string.empty": "email is required",
      }),
    city: Joi.string().trim().required().messages({
      "string.empty": "city is required",
      "any.required": "city is required",
    }),
  });
}

module.exports = StudentValidation;
