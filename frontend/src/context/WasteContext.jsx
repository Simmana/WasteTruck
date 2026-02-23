import React, { createContext, useState, useContext, useEffect } from 'react';

const WasteContext = createContext();

export const useWaste = () => useContext(WasteContext);

export const WasteProvider = ({ children }) => {
  const districts = {
    'Алмалинский': { growth: 1.2 },
    'Бостандыкский': { growth: 1.6 },
    'Медеуский': { growth: 0.8 }
  };

  const [bins, setBins] = useState([
    { id: 'A001', lat: 43.2385, lng: 76.8895, fill: 68, district: 'Алмалинский', address: 'ул. Толе би, 101' },
    { id: 'B002', lat: 43.2370, lng: 76.8900, fill: 55, district: 'Алмалинский', address: 'ул. Абая, 45' },
    { id: 'C003', lat: 43.2390, lng: 76.8910, fill: 92, district: 'Бостандыкский', address: 'пр. Аль-Фараби, 71' },
    { id: 'D004', lat: 43.2400, lng: 76.8880, fill: 42, district: 'Алмалинский', address: 'ул. Жамбыла, 89' },
    { id: 'E005', lat: 43.2410, lng: 76.8920, fill: 8, district: 'Бостандыкский', address: 'ул. Сатпаева, 32' },
    { id: 'F006', lat: 43.2420, lng: 76.8870, fill: 45, district: 'Алмалинский', address: 'ул. Макатаева, 15' },
    { id: 'G007', lat: 43.2430, lng: 76.8930, fill: 15, district: 'Медеуский', address: 'ул. Кабанбай батыра, 123' },
    { id: 'H008', lat: 43.2360, lng: 76.8860, fill: 78, district: 'Алмалинский', address: 'ул. Байтурсынова, 56' },
    { id: 'I009', lat: 43.2440, lng: 76.8950, fill: 23, district: 'Медеуский', address: 'ул. Кенесары, 34' }
  ]);

  const [trucks, setTrucks] = useState([
    { id: 'T001', name: 'Грузовик 1', route: [], color: '#ff4444', status: 'free' },
    { id: 'T002', name: 'Грузовик 2', route: [], color: '#4CAF50', status: 'free' },
    { id: 'T003', name: 'Грузовик 3', route: [], color: '#2196F3', status: 'free' }
  ]);

  // Симуляция роста заполненности с разной скоростью и случайными пиками
  useEffect(() => {
    const interval = setInterval(() => {
      setBins(prev => prev.map(bin => {
        const districtGrowth = districts[bin.district]?.growth || 1;
        const timeFactor = 0.5 + Math.random(); // случайный коэффициент времени
        let newFill = bin.fill + districtGrowth * timeFactor * (1 + Math.random() * 2);

        // Редко контейнер опустошается
        if (Math.random() < 0.15 && newFill > 50) newFill -= 40 + Math.random() * 20;

        return { ...bin, fill: Math.min(100, Math.max(0, Math.round(newFill))) };
      }));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Оптимизация маршрутов с случайным распределением
  const optimizeRoutes = () => {
  const base = [43.2385, 76.8895]; // база города

  // Делим контейнеры на срочные и обычные
  const urgentBins = bins.filter(b => b.fill > 70);
  const normalBins = bins.filter(b => b.fill <= 70);

  // Сортировка по удаленности от базы (для реалистичности)
  const distance = (a, b) => {
    const dx = a.lat - b[0];
    const dy = a.lng - b[1];
    return Math.sqrt(dx*dx + dy*dy);
  };

  urgentBins.sort((a, b) => distance(a, base) - distance(b, base));
  normalBins.sort((a, b) => distance(a, base) - distance(b, base));

  const truckRoutes = { T001: [], T002: [], T003: [] };

  // Равномерно распределяем срочные контейнеры
  urgentBins.forEach((bin, index) => {
    const truckId = ['T001', 'T002', 'T003'][index % 3];
    truckRoutes[truckId].push(bin.id);
  });

  // Добавляем обычные контейнеры, немного случайности
  normalBins.forEach(bin => {
    // выбираем грузовик с наименьшим количеством контейнеров
    const truckId = Object.keys(truckRoutes).reduce((minId, id) => 
      truckRoutes[id].length < truckRoutes[minId].length ? id : minId
    , 'T001');

    // иногда добавляем небольшой рандом для разнообразия
    if (Math.random() < 0.2) {
      const altTruck = ['T001', 'T002', 'T003'][Math.floor(Math.random() * 3)];
      truckRoutes[altTruck].push(bin.id);
    } else {
      truckRoutes[truckId].push(bin.id);
    }
  });

  // Обновляем грузовики
  setTrucks(prev => prev.map(truck => ({
    ...truck,
    route: truckRoutes[truck.id],
    status: truckRoutes[truck.id].length > 0 ? 'active' : 'free'
  })));
};

  const assignBinToTruck = (binId, truckId) => {
    setTrucks(prev => prev.map(truck => {
      if (truck.id === truckId && !truck.route.includes(binId)) {
        return { ...truck, route: [...truck.route, binId], status: 'active' };
      }
      if (truck.route.includes(binId) && truck.id !== truckId) {
        return { ...truck, route: truck.route.filter(id => id !== binId) };
      }
      return truck;
    }));
  };

  const resetRoutes = () => setTrucks(prev => prev.map(t => ({ ...t, route: [], status: 'free' })));

  return (
    <WasteContext.Provider value={{ bins, trucks, optimizeRoutes, assignBinToTruck, resetRoutes }}>
      {children}
    </WasteContext.Provider>
  );
};