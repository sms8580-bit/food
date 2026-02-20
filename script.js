const { useState, useEffect, useMemo } = React;

const API_KEY = '192f5d97e8b10dd08ee1e05ba98617dc6a1bb6a83843d96874ad22f20f8634e0';

// Pre-extracted Alley List (42 items) with Metadata
const ALLEY_LIST = [
    { "name": "2030골목", "district": "#중구", "keyword": "#맛집" },
    { "name": "가창우록리흑염소마을", "district": "#달성군", "keyword": "#흑염소" },
    { "name": "가창찐빵골목", "district": "#달성군", "keyword": "#찐빵" },
    { "name": "갓바위먹거리촌", "district": "#동구", "keyword": "#맛집" },
    { "name": "남산동보쌈골목", "district": "#중구", "keyword": "#보쌈" },
    { "name": "내당동 무침회골목", "district": "#서구", "keyword": "#무침회" },
    { "name": "대봉동 봉리단길", "district": "#중구", "keyword": "#치킨" },
    { "name": "대학로먹거리타운", "district": "#북구", "keyword": "#맛집" },
    { "name": "동인동찜갈비골목", "district": "#중구", "keyword": "#찜갈비" },
    { "name": "동천역먹거리타운", "district": "#북구", "keyword": "#맛집" },
    { "name": "동촌유원지명물먹거리촌", "district": "#동구", "keyword": "#맛집" },
    { "name": "동화사먹거리촌", "district": "#동구", "keyword": "#맛집" },
    { "name": "두류 젊음의 거리", "district": "#달서구", "keyword": "#맛집" },
    { "name": "들안길 먹거리타운거리", "district": "#수성구", "keyword": "#맛집" },
    { "name": "모다먹거리", "district": "#달서구", "keyword": "#맛집" },
    { "name": "바다맛길", "district": "#남구", "keyword": "#회" },
    { "name": "방천시장 김광석 길", "district": "#중구", "keyword": "#시장맛집" },
    { "name": "범어먹거리타운", "district": "#수성구", "keyword": "#맛집" },
    { "name": "범어천먹거리타운", "district": "#수성구", "keyword": "#맛집" },
    { "name": "복현오거리 먹자골목", "district": "#북구", "keyword": "#맛집" },
    { "name": "봉덕맛길", "district": "#남구", "keyword": "#맛집" },
    { "name": "부곡리매운탕마을", "district": "#달성군", "keyword": "#매운탕" },
    { "name": "비슬산 참맛길", "district": "#달성군", "keyword": "#맛집" },
    { "name": "상인동 술골", "district": "#달서구", "keyword": "#맛집" },
    { "name": "서대구로 음식거리", "district": "#서구", "keyword": "#맛집" },
    { "name": "서부오미가미거리", "district": "#서구", "keyword": "#구이" },
    { "name": "수밭골 웰빙음식거리", "district": "#달서구", "keyword": "#맛집" },
    { "name": "수성못먹거리타운", "district": "#수성구", "keyword": "#맛집" },
    { "name": "안지랑곱창골목", "district": "#남구", "keyword": "#곱창" },
    { "name": "앞산맛둘레길", "district": "#남구", "keyword": "#찌개" },
    { "name": "앞산카페거리", "district": "#남구", "keyword": "#카페" },
    { "name": "운암지 먹거리타운", "district": "#북구", "keyword": "#맛집" },
    { "name": "이인성사과나무맛집골목", "district": "#북구", "keyword": "#맛집" },
    { "name": "인동촌 아나고골목", "district": "#서구", "keyword": "#아나고" },
    { "name": "종로골목", "district": "#중구", "keyword": "#맛집" },
    { "name": "중리동 곱창골목", "district": "#서구", "keyword": "#곱창" },
    { "name": "진골목", "district": "#중구", "keyword": "#맛집" },
    { "name": "파계사먹거리촌", "district": "#동구", "keyword": "#맛집" },
    { "name": "평화시장닭똥집골목", "district": "#동구", "keyword": "#닭똥집" },
    { "name": "학정먹골촌", "district": "#북구", "keyword": "#찌개" },
    { "name": "함지공원먹골촌", "district": "#북구", "keyword": "#삼겹살" },
    { "name": "함지산먹골촌", "district": "#북구", "keyword": "#맛집" }
];

function Header({ currentView, selectedAlley }) {
    return (
        <header>
            <h1>대구 <span>음식골목</span> 맛집</h1>
            {currentView === 'alley-list' ? (
                <p>원하는 음식 골목을 선택하여 맛집을 탐방해보세요.</p>
            ) : (
                <div className="header-nav">
                    <h2>{selectedAlley}</h2>
                </div>
            )}
        </header>
    );
}

function SearchBar({ onSearch, placeholder }) {
    return (
        <div className="search-container">
            <input
                type="text"
                className="search-input"
                placeholder={placeholder}
                onChange={(e) => onSearch(e.target.value)}
            />
            <span className="search-icon">🔍</span>
        </div>
    );
}

function AlleyCard({ data, onClick }) {
    return (
        <div className="card alley-card" onClick={onClick}>
            <div className="alley-icon">🍽️</div>
            <h2>{data.name}</h2>
            <span className="tag district">{data.district}</span>
            <div className="click-hint">맛집 보기 👆</div>
        </div>
    );
}

function RestaurantCard({ data, onClick }) {
    const name = data.name;
    const street = data.street;
    const fullAddress = `대구광역시 ${data.location} ${data.street}`;
    const menuCount = data.menus.length;
    const repMenu = data.menus[0] ? data.menus[0].name : '메뉴 정보 없음';

    return (
        <div className="card restaurant-card" onClick={onClick}>
            <h2>{name}</h2>
            <div className="info">
                <p>
                    <span className="label">주소</span>
                    <span>{fullAddress}</span>
                </p>
                <p>
                    <span className="label">대표메뉴</span>
                    <span>{repMenu} {menuCount > 1 ? `외 ${menuCount - 1}개` : ''}</span>
                </p>
            </div>
            <div className="click-hint">상세 정보 보기 👆</div>
        </div>
    );
}

function Modal({ restaurant, onClose }) {
    if (!restaurant) return null;

    const fullAddress = `대구광역시 ${restaurant.location} ${restaurant.street}`;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>&times;</button>

                <div className="modal-header">
                    <h2>{restaurant.name} <span className="badge">{restaurant.street}</span></h2>
                </div>

                <div className="modal-details">
                    <div className="detail-item">
                        <span className="detail-label">📍 주소</span>
                        <span className="detail-value">{fullAddress}</span>
                    </div>
                </div>

                <div className="menu-list-title">전체 메뉴 ({restaurant.menus.length})</div>
                <div className="menu-list">
                    {restaurant.menus.map((menu, index) => (
                        <div key={index} className="menu-item">
                            <span className="menu-name">{menu.name}</span>
                            <span className="menu-price">{Number(menu.price).toLocaleString()}원</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function App() {
    // View State
    const [viewMode, setViewMode] = useState('alley-list'); // 'alley-list' | 'restaurant-list'
    const [selectedAlley, setSelectedAlley] = useState(null);

    // Data State
    const [restaurants, setRestaurants] = useState([]);
    const [filteredRestaurants, setFilteredRestaurants] = useState([]);
    const [visibleCount, setVisibleCount] = useState(12);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Search State
    const [alleySearchTerm, setAlleySearchTerm] = useState('');
    const [restaurantSearchTerm, setRestaurantSearchTerm] = useState('');

    const [selectedRestaurant, setSelectedRestaurant] = useState(null);

    // Filter Alleys
    const filteredAlleys = useMemo(() => {
        if (!alleySearchTerm.trim()) return ALLEY_LIST;
        return ALLEY_LIST.filter(alley =>
            alley.name.includes(alleySearchTerm) ||
            alley.district.includes(alleySearchTerm) ||
            alley.keyword.includes(alleySearchTerm)
        );
    }, [alleySearchTerm]);

    // Fetch Restaurants for Selected Alley
    const fetchAlleyRestaurants = async (alleyName) => {
        setLoading(true);
        setError(null);
        setRestaurants([]);
        setFilteredRestaurants([]);
        setVisibleCount(12);

        try {
            const encodedAlley = encodeURIComponent(alleyName);
            // Request enough items to cover the alley (assuming max 1000 items per alley)
            const url = `https://api.odcloud.kr/api/15097294/v1/uddi:f72f944d-b440-415d-97be-94be780dbbef?page=1&perPage=1000&serviceKey=${API_KEY}&cond%5B%EA%B3%A8%EB%AA%A9%EB%AA%85%3A%3AEQ%5D=${encodedAlley}`;

            const response = await fetch(url);
            if (!response.ok) throw new Error("데이터를 불러오는데 실패했습니다.");

            const result = await response.json();
            const groupedData = groupRestaurants(result.data);

            setRestaurants(groupedData);
            setFilteredRestaurants(groupedData);
        } catch (err) {
            console.error(err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const groupRestaurants = (data) => {
        const groups = {};
        data.forEach(item => {
            const name = item['업소명'];
            if (!name) return;

            if (!groups[name]) {
                groups[name] = {
                    name: name,
                    street: item['골목명'] || '',
                    location: item['시군구'] || '',
                    menus: []
                };
            }

            const menuName = item['메뉴명'];
            const price = item['가격(원)'] || item['가격'] || 0;

            if (menuName) {
                groups[name].menus.push({ name: menuName, price: price });
            }
        });
        return Object.values(groups);
    };

    // Handle Alley Selection
    const handleAlleyClick = (alley) => {
        setSelectedAlley(alley);
        setViewMode('restaurant-list');
        fetchAlleyRestaurants(alley);
    };

    // Handle Back
    const handleBack = () => {
        setViewMode('alley-list');
        setSelectedAlley(null);
        setRestaurants([]);
        setFilteredRestaurants([]);
        setRestaurantSearchTerm('');
    };

    // Filter Restaurants Logic
    useEffect(() => {
        if (viewMode !== 'restaurant-list') return;

        if (!restaurantSearchTerm.trim()) {
            setFilteredRestaurants(restaurants);
            return;
        }

        const lowerTerm = restaurantSearchTerm.toLowerCase();
        const filtered = restaurants.filter(r =>
            r.name.toLowerCase().includes(lowerTerm) ||
            r.menus.some(m => m.name.toLowerCase().includes(lowerTerm))
        );

        setFilteredRestaurants(filtered);
        setVisibleCount(12);
    }, [restaurantSearchTerm, restaurants, viewMode]);

    const handleLoadMore = () => {
        setVisibleCount(prevCount => prevCount + 12);
    };

    const openModal = (restaurant) => {
        setSelectedRestaurant(restaurant);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setSelectedRestaurant(null);
        document.body.style.overflow = 'auto';
    };

    // Render Alley List View
    if (viewMode === 'alley-list') {
        return (
            <div className="container">
                <Header currentView="alley-list" />
                <SearchBar
                    onSearch={setAlleySearchTerm}
                    placeholder="찾고 싶은 음식 골목 이름을 검색해보세요..."
                />

                <div className="result-count">
                    총 <strong>{filteredAlleys.length}</strong>개의 음식 골목이 있습니다.
                </div>

                <div className="restaurant-grid">
                    {filteredAlleys.map((alley, index) => (
                        <AlleyCard
                            key={index}
                            data={alley}
                            onClick={() => handleAlleyClick(alley.name)}
                        />
                    ))}
                </div>
            </div>
        );
    }

    // Render Restaurant List View
    const visibleRestaurants = filteredRestaurants.slice(0, visibleCount);
    const hasMore = visibleCount < filteredRestaurants.length;

    return (
        <div className="container">
            <Header currentView="restaurant-list" selectedAlley={selectedAlley} />

            <button className="floating-back-btn" onClick={handleBack}>
                ⬅️ 골목 목록으로
            </button>
            <SearchBar
                onSearch={setRestaurantSearchTerm}
                placeholder={`'${selectedAlley}' 내 맛집 또는 메뉴 검색...`}
            />

            {loading ? (
                <div className="loading">
                    <div className="loading-spinner"></div>
                    <p>{selectedAlley} 맛집을 불러오고 있습니다...</p>
                </div>
            ) : error ? (
                <div className="error">{error}</div>
            ) : (
                <>
                    <div className="result-count">
                        <strong>{filteredRestaurants.length}</strong>개의 맛집이 발견되었습니다.
                    </div>

                    <div className="restaurant-grid">
                        {visibleRestaurants.map((restaurant, index) => (
                            <RestaurantCard
                                key={index}
                                data={restaurant}
                                onClick={() => openModal(restaurant)}
                            />
                        ))}
                    </div>

                    {hasMore && (
                        <div className="load-more-container">
                            <button className="btn-load-more" onClick={handleLoadMore}>
                                더 보기 ({visibleCount} / {filteredRestaurants.length})
                            </button>
                        </div>
                    )}
                </>
            )}

            {selectedRestaurant && (
                <Modal
                    restaurant={selectedRestaurant}
                    onClose={closeModal}
                />
            )}
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
