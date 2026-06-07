import { useEffect, useState } from 'react'
import './App.css'
import Loader from "./components/Loader.jsx";
import Filters from "./components/Filters.jsx";
import CountryCard from "./components/CountryCard.jsx";
import CountryDetails from "./components/CountryDetails.jsx"; // Импортируем новый компонент
import { Route, Routes } from "react-router-dom";

// Компонент главной страницы со списком стран
function Home({ loading, error, filteredCountries, searchTerm, setSearchTerm, region, setRegion }) {
  return (
    <>
      <Filters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        region={region}
        setRegion={setRegion}
      />
      {loading ? (
        <Loader />
      ) : error ? (
        <p className={"error-message"}>{error}</p>
      ) : (
        <div className={"country-grid"}>
          {filteredCountries.length > 0 ? (
            filteredCountries.map((country) => (
              <CountryCard key={country.cca3} country={country} />
            ))
          ) : (
            <p className={"no-results"}>No countries found</p>
          )}
        </div>
      )}
    </>
  )
}

function App() {
  const [counties, setCounties] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [region, setRegion] = useState('All');
  const [error, setError] = useState(null);

  // Загрузка всех стран при первом рендере
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setLoading(true);
        // Запрашиваем только необходимые поля, чтобы избежать ошибки 400
        const url = 'https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital,cca3';
        
        const response = await fetch(url);

        if (!response.ok) {
          // Пытаемся получить описание ошибки от API, если оно есть
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.message || `Ошибка сервера: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Проверка, что пришел массив
        if (Array.isArray(data)) {
          setCounties(data);
          setFilteredCountries(data);
          setError(null);
        } else {
          throw new Error("API вернуло некорректный формат данных");
        }
      } catch (error) {
        console.error("Fetch error:", error);
        setError(error.message || "Не удалось загрузить страны.");
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  // Логика фильтрации и поиска
  useEffect(() => {
    let result = Array.isArray(counties) ? counties : [];
    
    if (region !== 'All') {
      result = result.filter((country) => country.region === region);
    }
    
    if (searchTerm && Array.isArray(result)) {
      result = result.filter((country) => 
        country.name.common.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredCountries(result);
  }, [searchTerm, region, counties]);

  return (
    <div className={"app-container"}>
      <header>
        <h1 
          onClick={() => window.location.href = '/'} 
          style={{ cursor: 'pointer' }}
        >
          Countries of the World
        </h1>
      </header>
      <main>
        <Routes>
          {/* Главная страница */}
          <Route path={"/"} element={
            <Home
              loading={loading}
              error={error}
              filteredCountries={filteredCountries}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              region={region}
              setRegion={setRegion}
            />
          }
          />
          
          {/* Страница деталей страны */}
          <Route path={"/country/:cca3"} element={<CountryDetails />} />
        </Routes>
      </main>
    </div>
  )
}

export default App