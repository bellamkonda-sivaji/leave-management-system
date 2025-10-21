// src/common/response.helper.ts
export class ApiResponse {
  static success(message: string, data?: any) {
    return {
      success: true,
      message,
      data: data || null,
      timestamp: new Date().toISOString(),
    };
  }

  static error(message: string, error?: any) {
    return {
      success: false,
      message,
      error: error?.name || error || 'Error',
      timestamp: new Date().toISOString(),
    };
  }
}
