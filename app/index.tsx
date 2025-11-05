import { Redirect } from 'expo-router';

export default function Index() {
  // Temporary: always show Welcome until auth is wired
  return <Redirect href="/welcome" />;
}
