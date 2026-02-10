# scripts/fetch_home.py
import urllib.request
import sys

url = 'http://127.0.0.1:5000/'
try:
    with urllib.request.urlopen(url, timeout=10) as r:
        ct = r.getheader('Content-Type')
        body = r.read().decode('utf-8', errors='replace')
        print('Status:', r.status, '-', ct)
        print('\n--- HTML start (first 4000 chars) ---\n')
        print(body[:4000])
except Exception as e:
    print('ERROR:', e)
    sys.exit(2)
