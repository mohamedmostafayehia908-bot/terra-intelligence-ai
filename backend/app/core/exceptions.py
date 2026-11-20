from fastapi import HTTPException, status

class TerraAPIException(HTTPException):
    def __init__(self, status_code: int, detail: str, error_code: str = "ERROR"):
        super().__init__(status_code=status_code, detail={"message": detail, "code": error_code})

class NotFoundError(TerraAPIException):
    def __init__(self, resource: str = "Resource"):
        super().__init__(status.HTTP_404_NOT_FOUND, f"{resource} not found", "NOT_FOUND")

class UnauthorizedError(TerraAPIException):
    def __init__(self, detail: str = "Could not validate credentials"):
        super().__init__(status.HTTP_401_UNAUTHORIZED, detail, "UNAUTHORIZED")

class ForbiddenError(TerraAPIException):
    def __init__(self, detail: str = "Not enough permissions"):
        super().__init__(status.HTTP_403_FORBIDDEN, detail, "FORBIDDEN")

class ValidationError(TerraAPIException):
    def __init__(self, detail: str = "Invalid input data"):
        super().__init__(status.HTTP_422_UNPROCESSABLE_ENTITY, detail, "VALIDATION_ERROR")

class ExternalAPIError(TerraAPIException):
    def __init__(self, service: str, detail: str = "Service unavailable"):
        super().__init__(status.HTTP_502_BAD_GATEWAY, f"{service} integration error: {detail}", "EXTERNAL_API_ERROR")

class DataUnavailableError(TerraAPIException):
    def __init__(self, dataset: str, reason: str = "No data records available for coordinates"):
        super().__init__(status.HTTP_404_NOT_FOUND, f"Dataset '{dataset}' unavailable: {reason}", "DATA_UNAVAILABLE")
