import { ContactInfoProps } from "../App";

export const ContactInfoCard = ({
  email,
  phone = 'не указано',
}: ContactInfoProps) => (
  <div className="card">
    <div className="card-header">Контактная информация</div>
    <div className="card-content">
      <p>Email: {email}</p>
      <p>Телефон: {phone}</p>
    </div>
  </div>
);
