export function isAtLeast18(dateOfBirth: string) {
    if (!dateOfBirth) return false;

    const birthDate: Date = new Date(dateOfBirth);
    // if (isNaN(birthDate)) return false;

    // Calculate the exact date they turn 18
    const eighteenthBirthday = new Date(
        birthDate.getFullYear() + 18,
        birthDate.getMonth(),
        birthDate.getDate()
    );

    // Check if today is on or after their 18th birthday
    return new Date() >= eighteenthBirthday;
}

export function toEgDate(date: string): string {
    const res = new Date(date).toLocaleString("en-EG")
    return res
}