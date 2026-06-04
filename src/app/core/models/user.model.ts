export interface User {
    Id: string;
    Username: string;
    Email: string;
    Chips: number;
}

export interface LoginCredentials {
    Username: string;
    Password: string;
}

export interface RegisterData {
    Username: string;
    Password: string;
    ConfirmPassword: string;
    Email: string;
}