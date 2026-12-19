import * as zod from "zod"
import { isAtLeast18 } from "../helpers/date"
export const signUpSchema = zod.object({
    name: zod
        .string()
        .nonempty("Name is required")
        .min(3, "Name must be at least 3 characters")
        .max(50, "Name cannot exceed 50 characters")
        .regex(/^[a-zA-Z\s]+$/, "Name can only contain letters and spaces"),

    email: zod
        .string()
        .nonempty("Email is required")
        .max(100, "Email cannot exceed 100 characters")
        .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address"),

    dateOfBirth: zod
        .string()
        .nonempty("Date of birth is required")
        .refine((date) => isAtLeast18(date), {
            message: "You must be at least 18 years old",
        }),

    gender: zod
        .string()
        .nonempty("Gender is required")
        .regex(/^(male|female)$/i, "Gender must be either male or female"),

    password: zod
        .string()
        .nonempty("Password is required")
        .min(8, "Password must be at least 8 characters")
        .max(32, "Password cannot exceed 32 characters")
        .regex(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
            "Password must include uppercase, lowercase, a number, and a special character '(' and ')' not allowed"
        ),

    rePassword: zod
        .string()
        .min(1, "Please confirm your password"),
}).refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
});