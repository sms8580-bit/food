import urllib.request
import json
import ssl

context = ssl._create_unverified_context()
api_key = "192f5d97e8b10dd08ee1e05ba98617dc6a1bb6a83843d96874ad22f20f8634e0"

url = f"https://api.odcloud.kr/api/15097294/v1/uddi:f72f944d-b440-415d-97be-94be780dbbef?page=1&perPage=1&serviceKey={api_key}"

try:
    response = urllib.request.urlopen(url, context=context)
    data = json.loads(response.read().decode('utf-8'))
    
    if data.get('data'):
        item = data['data'][0]
        print("Keys found:", item.keys())
        print("Sample Item:", json.dumps(item, ensure_ascii=False, indent=2))
    else:
        print("No data found")
        
except Exception as e:
    print(f"Error: {e}")
