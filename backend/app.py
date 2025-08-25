from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from typing import List

from .database import Base, engine, get_db
from .models import User, Ticket, Comment
from .schemas import UserCreate, UserOut, TicketCreate, TicketOut, CommentCreate, CommentOut
from .auth import hash_password, authenticate_user, create_access_token, get_current_user

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # tighten in prod
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/register", response_model=UserOut)
def register(user_in: UserCreate, db: Session = Depends(get_db)):
    if db.query(User).filter(User.username == user_in.username).first():
        raise HTTPException(400, "Username already taken")
    user = User(username=user_in.username, hashed_password=hash_password(user_in.password))
    db.add(user)
    db.commit()
    db.refresh(user)
    return user

@app.post("/login")
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = authenticate_user(db, form_data.username, form_data.password)
    if not user:
        raise HTTPException(401, "Incorrect username or password")
    token = create_access_token({"sub": user.username})
    return {"access_token": token, "token_type": "bearer"}

@app.post("/tickets", response_model=TicketOut)
def create_ticket(ticket_in: TicketCreate, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    ticket = Ticket(**ticket_in.dict(), creator_id=user.id)
    db.add(ticket)
    db.commit()
    db.refresh(ticket)
    return ticket

@app.get("/tickets", response_model=List[TicketOut])
def list_tickets(db: Session = Depends(get_db), user: User = Depends(get_current_user),
                 status: str | None = None, priority: str | None = None, q: str | None = None):
    query = db.query(Ticket)
    if status:
        query = query.filter(Ticket.status == status)
    if priority:
        query = query.filter(Ticket.priority == priority)
    if q:
        like = f"%{q}%"
        query = query.filter(Ticket.title.ilike(like) | Ticket.description.ilike(like))
    return query.order_by(Ticket.created_at.desc()).all()

@app.post("/tickets/{ticket_id}/comments", response_model=CommentOut)
def add_comment(ticket_id: int, comment_in: CommentCreate, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    ticket = db.query(Ticket).filter(Ticket.id == ticket_id).first()
    if not ticket:
        raise HTTPException(404, "Ticket not found")
    c = Comment(content=comment_in.content, ticket_id=ticket.id, user_id=user.id)
    db.add(c)
    db.commit()
    db.refresh(c)
    return c

@app.get("/tickets/{ticket_id}/comments", response_model=List[CommentOut])
def list_comments(ticket_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    return db.query(Comment).filter(Comment.ticket_id == ticket_id).order_by(Comment.created_at).all()
