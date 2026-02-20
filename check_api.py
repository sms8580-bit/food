import urllib.request
import json
import ssl

context = ssl._create_unverified_context()

api_key = "192f5d97e8b10dd08ee1e05ba98617dc6a1bb6a83843d96874ad22f20f8634e0"
# Request 1 item to get totalCount, but header info is enough
url = f"https://api.odcloud.kr/api/15097294/v1/uddi:f72f944d-b440-415d-97be-94be780dbbef?page=1&perPage=1&serviceKey={api_key}"

try:
    response = urllib.request.urlopen(url, context=context)
    data = json.loads(response.read().decode('utf-8'))
    
    total_count = data.get('totalCount', 0)
    print(f"Total Count: {total_count}")
    
    # If total count is reasonable, fetch all to find unique '골목명'
    if total_count > 0:
        # Fetch all
        url_all = f"https://api.odcloud.kr/api/15097294/v1/uddi:f72f944d-b440-415d-97be-94be780dbbef?page=1&perPage={total_count}&serviceKey={api_key}"
        response_all = urllib.request.urlopen(url_all, context=context)
        data_all = json.loads(response_all.read().decode('utf-8'))
        
        alleys = set()
        for item in data_all.get('data', []):
            alley_name = item.get('골목명')
            if alley_name:
                alleys.add(alley_name)
        
        print(f"Unique Alleys: {list(alleys)}")
        
except Exception as e:
    print(f"Error: {e}")
