import urllib.request
import json
import ssl
import urllib.parse
import time

context = ssl._create_unverified_context()
api_key = "192f5d97e8b10dd08ee1e05ba98617dc6a1bb6a83843d96874ad22f20f8634e0"

alleys = [
  "2030골목", "가창우록리흑염소마을", "가창찐빵골목", "갓바위먹거리촌", "남산동보쌈골목",
  "내당동 무침회골목", "대봉동 봉리단길", "대학로먹거리타운", "동인동찜갈비골목", "동천역먹거리타운",
  "동촌유원지명물먹거리촌", "동화사먹거리촌", "두류 젊음의 거리", "들안길 먹거리타운거리", "모다먹거리",
  "바다맛길", "방천시장 김광석 길", "범어먹거리타운", "범어천먹거리타운", "복현오거리 먹자골목",
  "봉덕맛길", "부곡리매운탕마을", "비슬산 참맛길", "상인동 술골", "서대구로 음식거리",
  "서부오미가미거리", "수밭골 웰빙음식거리", "수성못먹거리타운", "안지랑곱창골목", "앞산맛둘레길",
  "앞산카페거리", "운암지 먹거리타운", "이인성사과나무맛집골목", "인동촌 아나고골목", "종로골목",
  "중리동 곱창골목", "진골목", "파계사먹거리촌", "평화시장닭똥집골목", "학정먹골촌",
  "함지공원먹골촌", "함지산먹골촌"
]

enriched_data = []

print(f"Enriching {len(alleys)} alleys...")

for alley in alleys:
    try:
        encoded_alley = urllib.parse.quote(alley)
        url = f"https://api.odcloud.kr/api/15097294/v1/uddi:f72f944d-b440-415d-97be-94be780dbbef?page=1&perPage=1&serviceKey={api_key}&cond%5B%EA%B3%A8%EB%AA%A9%EB%AA%85%3A%3AEQ%5D={encoded_alley}"
        
        response = urllib.request.urlopen(url, context=context)
        data = json.loads(response.read().decode('utf-8'))
        items = data.get('data', [])
        
        district = "대구"
        keyword = "맛집"
        
        if items:
            item = items[0]
            district = item.get('시군구', '대구')
            
            # Derive keyword from alley name or menu
            if '갈비' in alley: keyword = '찜갈비'
            elif '곱창' in alley: keyword = '곱창/막창'
            elif '닭똥집' in alley: keyword = '닭똥집'
            elif '무침회' in alley: keyword = '무침회'
            elif '매운탕' in alley: keyword = '매운탕'
            elif '카페' in alley: keyword = '카페/디저트'
            elif '흑염소' in alley: keyword = '흑염소'
            elif '찐빵' in alley: keyword = '찐빵/만두'
            elif '아나고' in alley: keyword = '아나고'
            elif '보쌈' in alley: keyword = '보쌈'
            elif '회' in alley or '바다' in alley: keyword = '회/해산물'
            else:
                # Fallback to menu name if generic
                menu = item.get('메뉴명', '')
                if menu:
                    keyword = menu.split(' ')[0] # First word of menu
        
        enriched_data.append({
            "name": alley,
            "district": f"#{district}",
            "keyword": f"#{keyword}"
        })
        print(f"Processed {alley}: {district}, {keyword}")
        # time.sleep(0.05)
        
    except Exception as e:
        print(f"Error processing {alley}: {e}")
        enriched_data.append({
            "name": alley,
            "district": "#대구",
            "keyword": "#맛집"
        })

print("\n=== JSON RESULT ===")
print(json.dumps(enriched_data, ensure_ascii=False, indent=2))
