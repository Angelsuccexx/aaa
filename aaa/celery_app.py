from celery import Celery
import os
from celery_config import make_celery

# Initialize Celery
celery = make_celery()

# Import tasks after celery is initialized to avoid circular imports
from app import periodic_health_check, simulate_ai_training_async, optimize_system_async

if __name__ == '__main__':
    celery.start()