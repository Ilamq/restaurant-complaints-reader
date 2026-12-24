import Reader from './components/Reader.jsx';
import { slides } from './data/lesson.js';

export default function App() {
  return <Reader slides={slides} />;
}
