import { LocationProps } from '../App';

export const LocationCard = ({
  city = 'не указано',
  country = 'не указано',
  address = 'не указано',
}: Partial<LocationProps>) => (
  <div className="card">
    <div className="card-header">Местоположение</div>
    <div className="card-content">
      <p>Страна: {country}</p>
      <p>Город: {city}</p>
      <p>Адрес: {address}</p>
    </div>
  </div>
);
