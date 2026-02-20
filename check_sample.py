import urllib.request
import json
import ssl

context = ssl._create_unverified_context()
api_key = "192f5d97e8b10dd08ee1e05ba98617dc6a1bb6a83843d96874ad22f20f8634e0"

# Fetch 1000 items from page 1, 10, 20 to sample
alleys = set()

def fetch_page(page, per_page=1000):
    url = f"https://api.odcloud.kr/api/15097294/v1/uddi:f72f944d-b440-415d-97be-94be780dbbef?page={page}&perPage={per_page}&serviceKey={api_key}"
    try:
        response = urllib.request.urlopen(url, context=context)
        data = json.loads(response.read().decode('utf-8'))
        for item in data.get('data', []):
            alley = item.get('골목명')
            if alley:
                alleys.add(alley)
        print(f"Page {page} done. Current unique alleys: {len(alleys)}")
    except Exception as e:
        print(f"Error page {page}: {e}")

# Sample diverse pages
fetch_page(1)
fetch_page(10)
fetch_page(20)
fetch_page(50)

print(f"Unique Alleys found: {list(alleys)}")
