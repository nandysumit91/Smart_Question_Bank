import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AppContext } from '../../Context/AppContext';

const RegisterRedirect = () => {
  const { role } = useContext(AppContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (role === 'teacher') {
      navigate('/dashboard');
    } else if (role === 'moderator') {
      navigate('/moderator-dashboard');
    } else {
      navigate('/unauthorized'); // Optional fallback
    }
  }, [role]);

  return null;
};

export default RegisterRedirect;
