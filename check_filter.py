import urllib.request
import json
import ssl
import urllib.parse

context = ssl._create_unverified_context()
api_key = "192f5d97e8b10dd08ee1e05ba98617dc6a1bb6a83843d96874ad22f20f8634e0"

# Target Alley to test
target_alley = "바다맛길"
encoded_alley = urllib.parse.quote(target_alley)

# Try standard public data portal filter format
# keys might be 'cond[골목명::EQ]'
url = f"https://api.odcloud.kr/api/15097294/v1/uddi:f72f944d-b440-415d-97be-94be780dbbef?page=1&perPage=10&serviceKey={api_key}&cond%5B%EA%B3%A8%EB%AA%A9%EB%AA%85%3A%3AEQ%5D={encoded_alley}"

print(f"Testing URL: {url}")

try:
    response = urllib.request.urlopen(url, context=context)
    data = json.loads(response.read().decode('utf-8'))
    
    print(f"Total Count: {data.get('totalCount')}")
    items = data.get('data', [])
    print(f"Items received: {len(items)}")
    
    for item in items:
        print(f"Alley: {item.get('골목명')}, Name: {item.get('업소명')}")
        
except Exception as e:
    print(f"Error: {e}")
