#!/usr/bin/env python3
"""
Health check script for Docker and Render
"""
import sys
import requests

def health_check():
    try:
        # Try to connect to the local server
        response = requests.get('http://localhost:5000/api/system-status', timeout=5)
        if response.status_code == 200:
            print("✅ Health check passed")
            return True
        else:
            print(f"❌ Health check failed: Status {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Health check error: {e}")
        return False

if __name__ == '__main__':
    success = health_check()
    sys.exit(0 if success else 1)