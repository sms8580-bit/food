import urllib.request
import json
import ssl

context = ssl._create_unverified_context()
api_key = "192f5d97e8b10dd08ee1e05ba98617dc6a1bb6a83843d96874ad22f20f8634e0"

# Fetch all 72k
per_page = 80000
url = f"https://api.odcloud.kr/api/15097294/v1/uddi:f72f944d-b440-415d-97be-94be780dbbef?page=1&perPage={per_page}&serviceKey={api_key}"

print("Fetching all data to extract unique alleys...")
try:
    response = urllib.request.urlopen(url, context=context)
    data = json.loads(response.read().decode('utf-8'))
    
    items = data.get('data', [])
    alleys = set()
    for item in items:
        alley = item.get('골목명')
        if alley:
            alleys.add(alley)
            
    sorted_alleys = sorted(list(alleys))
    print(f"Total Unique Alleys: {len(sorted_alleys)}")
    print(json.dumps(sorted_alleys, ensure_ascii=False))
        
except Exception as e:
    print(f"Error: {e}")
