export interface ApiResponse<T> {
  status_code: number;
  status_message: string;
  error_message: string | null;
  response_data: T | null;
}