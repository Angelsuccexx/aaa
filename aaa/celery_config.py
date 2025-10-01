import os
from celery import Celery

def make_celery():
    """Configure and return Celery instance"""
    redis_url = os.environ.get('REDIS_URL', 'redis://localhost:6379/0')
    
    celery = Celery(
        'cybersecurity.tasks',
        broker=redis_url,
        backend=redis_url,
        include=['app']
    )
    
    # Celery configuration
    celery.conf.update(
        task_serializer='json',
        accept_content=['json'],
        result_serializer='json',
        timezone='UTC',
        enable_utc=True,
        task_track_started=True,
        task_time_limit=30 * 60,  # 30 minutes
        worker_max_tasks_per_child=100,
        worker_prefetch_multiplier=1,
        
        # Beat schedule for periodic tasks
        beat_schedule={
            'health-check-every-30-seconds': {
                'task': 'app.periodic_health_check',
                'schedule': 30.0,
            },
            'ai-training-every-hour': {
                'task': 'app.simulate_ai_training_async',
                'schedule': 3600.0,
            },
            'system-optimization-every-30-minutes': {
                'task': 'app.optimize_system_async',
                'schedule': 1800.0,
            },
        }
    )
    
    return celery