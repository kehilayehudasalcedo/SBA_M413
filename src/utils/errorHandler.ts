//✖️❌❎
export class AppError extends Error {
  public statusCode: number;
  constructor(message: string, statusCode: number = 500) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
  }
}
export function handleError(error: unknown): void {
  if (error instanceof AppError) {
    console.error(`✖️ [Application Error - Code ${error.statusCode}]: ${error.message}`);
  } else if (error instanceof Error) {
    console.error(`✖️ [System Error]: ${error.message}`);
  } else {
    console.error("✖️[Unknown Error]: An unexpected error occurred."); 
  }
}