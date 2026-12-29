import { useLocation } from 'react-router-dom';

export default function Login() {
  const { state } = useLocation();

  return (
    <>
      <h1>Log in</h1>
      {state?.message && <p role="status">{state.message}</p>}
      <p>Coming soon</p>
    </>
  );
}
