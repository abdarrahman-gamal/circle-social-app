import * as zod from "zod"
export const signInSchema = zod.object({
    email: zod
        .string()
        .nonempty("Email is required")
        .max(100, "Email cannot exceed 100 characters")
        .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address"),

    password: zod
        .string()
        .nonempty("Password is required")
        .min(8, "Password must be at least 8 characters")
        .max(32, "Password cannot exceed 32 characters")
        .regex(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
            "Password must include uppercase, lowercase, a number, and a special character '(' and ')' not allowed"
        )
})