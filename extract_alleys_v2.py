import urllib.request
import json
import ssl
import time

context = ssl._create_unverified_context()
api_key = "192f5d97e8b10dd08ee1e05ba98617dc6a1bb6a83843d96874ad22f20f8634e0"

# Fetch in chunks
per_page = 2000
total_items = 72350
alleys = set()

print(f"Fetching {total_items} items in chunks of {per_page}...")

page = 1
while (page - 1) * per_page < total_items:
    url = f"https://api.odcloud.kr/api/15097294/v1/uddi:f72f944d-b440-415d-97be-94be780dbbef?page={page}&perPage={per_page}&serviceKey={api_key}"
    try:
        response = urllib.request.urlopen(url, context=context)
        data = json.loads(response.read().decode('utf-8'))
        items = data.get('data', [])
        
        if not items:
            break
            
        for item in items:
            alley = item.get('골목명')
            if alley:
                alleys.add(alley)
                
        print(f"Page {page}: Found {len(items)} items. Total Unique Alleys: {len(alleys)}")
        page += 1
        # time.sleep(0.1) # Be nice to API
        
    except Exception as e:
        print(f"Error on page {page}: {e}")
        break

sorted_alleys = sorted(list(alleys))
print("\n=== FINAL ALLEY LIST ===")
print(json.dumps(sorted_alleys, ensure_ascii=False))
