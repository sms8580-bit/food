import urllib.request
import json
import ssl

context = ssl._create_unverified_context()
api_key = "192f5d97e8b10dd08ee1e05ba98617dc6a1bb6a83843d96874ad22f20f8634e0"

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
        
        print(f"Page {page} done.")
        page += 1
    except Exception as e:
        print(f"Error on page {page}: {e}")
        break

sorted_alleys = sorted(list(alleys))
with open('alleys.json', 'w', encoding='utf-8') as f:
    json.dump(sorted_alleys, f, ensure_ascii=False, indent=2)

print("Done. Saved to alleys.json")
