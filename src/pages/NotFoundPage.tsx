import { Link } from 'react-router-dom';
import { H1, Body } from '../components/ui';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen sm:min-h-0 bg-white max-w-[375px] mx-auto sm:rounded-2xl sm:shadow-lg flex items-center justify-center p-8">
      <div className="text-center">
        <H1 className="mb-4">Page not found</H1>
        <Body className="block mb-6 text-text-secondary">
          The page you're looking for doesn't exist.
        </Body>
        <Link
          to="/"
          className="inline-block px-6 py-2 bg-accent text-white rounded-lg hover:opacity-90 transition-opacity"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
