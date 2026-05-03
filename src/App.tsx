import './App.css';
import { ContactInfoCard } from './shared/ContactInfoCard';
import { LocationCard } from './shared/LocationCard';
import { InterestsCard } from './shared/InterestsCard';
import { DescriptionCard } from './shared/DescriptionCard';

interface UserProfileProps {
  userName: string; // обязательное свойство
  protoUrl?: string | null; // необязательное свойство
  userDescription: string; // обязательное свойство
  openForWork?: boolean; // необязательное свойство
  contactInfo: ContactInfoProps; // обязательное свойство
  location?: LocationProps; // необязательное свойство
  interests?: string[]; // необязательное свойство
}

export interface DescriptionProps {
  userName: string; // обязательное свойство
  protoUrl?: string | null; // необязательное свойство
  userDescription: string; // обязательное свойство
}

export interface ContactInfoProps {
  email: string; // обязательное свойство
  phone?: string; // необязательное свойство
}

export interface LocationProps {
  city: string; // обязательное свойство
  country: string; // обязательное свойство
  address?: string; // необязательное свойство
}

function App() {
  const userProfile: UserProfileProps = {
    userName: 'Дэн', // обязательное свойство
    protoUrl: null, // необязательное свойство
    userDescription: 'Любитель React и фронтенд разработки', // обязательное свойство
    openForWork: true, // необязательное свойство
    contactInfo: {
      // обязательное свойство
      email: 'abramov@example.com', // обязательное свойство
      phone: '+1234567890', // необязательное свойство
    },
    location: {
      // необязательное свойство
      city: 'Москва', // обязательное свойство
      country: 'Россия', // обязательное свойство
      address: 'Большая полянка 44', // необязательное свойство
    },
    interests: ['программирование', 'путешествия', 'фотография'], // необязательное свойство
  };

  return (
    <>
      <DescriptionCard
        userName={userProfile.userName}
        protoUrl={userProfile.protoUrl}
        userDescription={userProfile.userDescription}
      />
      <div className="main">
        <ContactInfoCard {...userProfile.contactInfo} />
        <LocationCard {...userProfile.location} />
        <InterestsCard interests={userProfile.interests} />
      </div>
    </>
  );
}

export default App;
