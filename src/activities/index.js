import Listening from './Listening.jsx';
import Quiz from './Quiz.jsx';
import SortBoard from './SortBoard.jsx';
import { Cover, Discussion, Language, Objectives, Reflection, Vocabulary } from './Static.jsx';
import Unjumble from './Unjumble.jsx';
import Video from './Video.jsx';
import Writing from './Writing.jsx';

// Slide `type` -> component. Add a new activity by adding one line here.
export const registry = {
  cover: Cover, objectives: Objectives, discussion: Discussion, vocabulary: Vocabulary, language: Language,
  reflection: Reflection, sort: SortBoard, quiz: Quiz, video: Video, listening: Listening, unjumble: Unjumble, writing: Writing,
};
