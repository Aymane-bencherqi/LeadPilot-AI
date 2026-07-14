import urllib.request
import json
import ssl

api_key = "YOUR_GEMINI_API_KEY"
url = f"https://generativelanguage.googleapis.com/v1beta/models?key={api_key}"

req = urllib.request.Request(url, headers={'Content-Type': 'application/json'})

try:
    context = ssl._create_unverified_context()
    response = urllib.request.urlopen(req, context=context)
    print("SUCCESS: 200 OK")
    print(response.read().decode('utf-8'))
except urllib.error.HTTPError as e:
    print(f"ERROR: {e.code} {e.reason}")
    print(e.read().decode('utf-8'))
except Exception as e:
    print(f"UNKNOWN ERROR: {e}")
