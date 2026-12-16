from fastapi import Request
from fastapi.exceptions import HTTPException, RequestValidationError
from fastapi.responses import JSONResponse


async def http_exception_handler(
    request: Request,
    exc: HTTPException,
):
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "status_code": exc.status_code,
            "status_message": "Failed",
            "error_message": str(exc.detail),
            "response_data": None,
        },
    )


async def validation_exception_handler(
    request: Request,
    exc: RequestValidationError,
):
    errors = exc.errors()

    if errors:
        error = errors[0]

        if "password" in error.get("loc", []):
            message = "Password must be at least 8 characters."

        elif "email" in error.get("loc", []):
            message = "Please enter a valid email address."

        else:
            message = error.get("msg", "Validation error")

    else:
        message = "Validation error"

    return JSONResponse(
        status_code=422,
        content={
            "status_code": 422,
            "status_message": "Failed",
            "error_message": message,
            "response_data": None,
        },
    )