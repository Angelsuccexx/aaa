#!/usr/bin/env python3
"""
Database migration script for Render
"""
import os
import sys
from app import init_db

if __name__ == '__main__':
    print("🚀 Running database migrations...")
    if init_db():
        print("✅ Database migrations completed successfully!")
        sys.exit(0)
    else:
        print("❌ Database migrations failed!")
        sys.exit(1)