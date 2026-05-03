import { DescriptionProps } from '../App';
import defaultUserPhoto from '../assets/photo-default.svg';

export const DescriptionCard = ({
  userName,
  protoUrl,
  userDescription,
}: DescriptionProps) => {
  return (
    <div className="description">
      <img
        className="photo--default"
        src={protoUrl ?? defaultUserPhoto}
        alt={userName}
      />
      <h4>{userName}</h4>
      <p>{userDescription}</p>
    </div>
  );
};
