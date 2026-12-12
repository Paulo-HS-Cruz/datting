import { Redirect } from 'expo-router';

/** The entry point. Today every visit starts on the public area. */
export default function IndexRoute() {
  return <Redirect href="/welcome" />;
}
