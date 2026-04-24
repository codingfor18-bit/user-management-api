from sqlalchemy.orm import Session
from app import models, schemas
from utils.security import hash_password

# CREATE
def create_user(db, user):
    hashed_pwd = hash_password(user.password)
    print("Hashed password:", hashed_pwd)  # Debugging line
    new_user = models.User(
        name=user.name,
        email=user.email,
        password=hashed_pwd
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

# READ ALL
def get_users(db: Session):
    return db.query(models.User).all()

# READ ONE
def get_user(db: Session, user_id: int):
    return db.query(models.User).filter(models.User.id == user_id).first()

# UPDATE
def update_user(db: Session, user_id: int, user: schemas.UserUpdate):
    db_user = get_user(db, user_id)
    if not db_user:
        return None

    if user.name:
        db_user.name = user.name
    if user.email:
        db_user.email = user.email

    db.commit()
    db.refresh(db_user)
    return db_user

# DELETE
def delete_user(db: Session, user_id: int):
    db_user = get_user(db, user_id)
    if not db_user:
        return None

    db.delete(db_user)
    db.commit()
    return db_user