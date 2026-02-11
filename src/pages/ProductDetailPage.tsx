import { useParams, useNavigate } from 'react-router-dom';
import {
  H1,
  Body,
  Spinner,
  ErrorMessage,
  ChevronLeftIcon,
} from '../components/ui';
import { useProduct } from '../hooks/useProductList';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: product, isLoading, error, refetch } = useProduct(Number(id));

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen sm:min-h-0 sm:py-24 max-w-[375px] mx-auto">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex items-center justify-center min-h-screen sm:min-h-0 sm:py-24 max-w-[375px] mx-auto">
        <ErrorMessage message="Product not found" onRetry={() => refetch()} />
      </div>
    );
  }

  return (
    <div className="min-h-screen sm:min-h-[480px] bg-white max-w-[375px] mx-auto sm:rounded-2xl sm:shadow-lg">
      <div>
        <div className="p-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            aria-label="Go back"
            className="text-text-secondary hover:opacity-70 transition-opacity"
          >
            <ChevronLeftIcon size={24} />
          </button>
        </div>

        <div className="px-6 pb-8">
          <div className="flex justify-center mb-8">
            <H1>{product.name}</H1>
          </div>

          <Body>{product.description || 'No description'}</Body>
        </div>
      </div>
    </div>
  );
}
