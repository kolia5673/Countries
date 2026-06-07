import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Loader from './Loader';

const CountryDetails = () => {
  const { cca3 } = useParams();
  const navigate = useNavigate();
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCountryDetail = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://restcountries.com/v3.1/alpha/${cca3}`);
        if (!response.ok) throw new Error('Країну не знайдено');
        const data = await response.json();
        setCountry(data[0]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCountryDetail();
  }, [cca3]);

  if (loading) return <Loader />;
  if (error) return <p className="error-message">{error}</p>;
  if (!country) return null;

  return (
    <div className="country-details">
      <button className="back-button" onClick={() => navigate(-1)}>
        &larr; Back
      </button>

      <div className="details-content">
        <img src={country.flags.svg} alt={country.name.common} className="details-flag" />
        
        <div className="details-text">
          <h2>{country.name.common}</h2>
          <div className="details-grid">
            <div className="details-col">
              <p><strong>Native Name: </strong>{Object.values(country.name.nativeName || {})[0]?.common || country.name.common}</p>
              <p><strong>Population: </strong>{country.population.toLocaleString()}</p>
              <p><strong>Region: </strong>{country.region}</p>
              <p><strong>Sub Region: </strong>{country.subregion}</p>
              <p><strong>Capital: </strong>{country.capital?.join(', ')}</p>
            </div>
            <div className="details-col">
              <p><strong>Top Level Domain: </strong>{country.tld?.join(', ')}</p>
              <p><strong>Currencies: </strong>{Object.values(country.currencies || {}).map(c => c.name).join(', ')}</p>
              <p><strong>Languages: </strong>{Object.values(country.languages || {}).join(', ')}</p>
            </div>
          </div>

          {country.borders && (
            <div className="borders">
              <strong>Border Countries: </strong>
              <div className="border-list">
                {country.borders.map(border => (
                  <Link key={border} to={`/country/${border}`} className="border-badge">
                    {border}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CountryDetails;