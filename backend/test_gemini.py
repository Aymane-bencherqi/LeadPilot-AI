import urllib.request
import json
import ssl

api_key = "YOUR_GEMINI_API_KEY"
url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={api_key}"

prompt = """
You are an expert B2B sales consultant and AI automation specialist.
Analyze the following business:
Company: Test Company
Industry: Software
Location: Rabat
Description: A test company

Return your response as valid JSON using exactly this structure:
{
  "confidenceScore": 85,
  "companySummary": "...",
  "painPoints": ["...", "...", "..."],
  "opportunities": ["...", "...", "..."],
  "recommendedPitch": "...",
  "generatedEmail": {
    "subject": "...",
    "body": "..."
  }
}
"""

data = {
    "contents": [{"parts": [{"text": prompt}]}],
    "generationConfig": {"responseMimeType": "application/json"}
}

req = urllib.request.Request(url, data=json.dumps(data).encode('utf-8'), headers={'Content-Type': 'application/json'})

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
