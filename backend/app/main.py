from fastapi import FastAPI, APIRouter
from fastapi.exceptions import HTTPException
from app.core.exception_handlers import http_exception_handler
from fastapi.middleware.cors import CORSMiddleware
from app.features.categories.categories_router import router as category_router
from app.features.auth.auth_router import router as auth_router
from app.features.tags.tags_router import router as tags_router
from app.features.notes.notes_router import router as note_router
from app.features.auth.auth_models import User
from app.features.categories.categories_models import Category
from app.features.notes.notes_models import Note, NoteTag
from app.features.tags.tags_models import Tag

from fastapi.exceptions import HTTPException, RequestValidationError

from app.core.exception_handlers import (
    http_exception_handler,
    validation_exception_handler,
)


from fastapi import FastAPI, APIRouter
from fastapi.exceptions import HTTPException
from app.core.exception_handlers import http_exception_handler
from fastapi.middleware.cors import CORSMiddleware
from app.features.categories.categories_router import router as category_router
from app.features.auth.auth_router import router as auth_router
from app.features.tags.tags_router import router as tags_router
from app.features.notes.notes_router import router as note_router
from app.features.auth.auth_models import User
from app.features.categories.categories_models import Category
from app.features.notes.notes_models import Note, NoteTag
from app.features.tags.tags_models import Tag

from fastapi.exceptions import HTTPException, RequestValidationError

from app.core.exception_handlers import (
    http_exception_handler,
    validation_exception_handler,
)




app = FastAPI(
     title="Notes API",
)



app.add_exception_handler(
    HTTPException,
    http_exception_handler,
)

app.add_exception_handler(
    RequestValidationError,
    validation_exception_handler,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://notes-three-orpin-33.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


api_router = APIRouter(
    prefix="/api/v1"
)

api_router.include_router(auth_router)
api_router.include_router(category_router)
api_router.include_router(tags_router)
api_router.include_router(note_router)

app.include_router(api_router)




app = FastAPI(
     title="Notes API",
)



app.add_exception_handler(
    HTTPException,
    http_exception_handler,
)

app.add_exception_handler(
    RequestValidationError,
    validation_exception_handler,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


api_router = APIRouter(
    prefix="/api/v1"
)

api_router.include_router(auth_router)
api_router.include_router(category_router)
api_router.include_router(tags_router)
api_router.include_router(note_router)

app.include_router(api_router)


