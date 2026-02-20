import urllib.request
import json
import ssl
import time

context = ssl._create_unverified_context()
api_key = "192f5d97e8b10dd08ee1e05ba98617dc6a1bb6a83843d96874ad22f20f8634e0"

# Try fetching 10000 first to see if it works or caps
per_page = 10000
url = f"https://api.odcloud.kr/api/15097294/v1/uddi:f72f944d-b440-415d-97be-94be780dbbef?page=1&perPage={per_page}&serviceKey={api_key}"

print(f"Requesting {per_page} items...")
start = time.time()
try:
    response = urllib.request.urlopen(url, context=context)
    data = json.loads(response.read().decode('utf-8'))
    count = len(data.get('data', []))
    print(f"Received {count} items.")
    print(f"Time taken: {time.time() - start:.2f}s")
    
    if count == per_page:
        print("API likely supports large fetches. Trying full 80000...")
        # Optional: try larger if first succeeded
    else:
        print("API returned fewer items than requested. Limit might be reached.")

except Exception as e:
    print(f"Error: {e}")
