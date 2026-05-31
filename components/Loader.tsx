import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';

export default function Loader() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        className="w-12 h-12 border-4 border-primary-light border-t-primary-medium rounded-full"
      />
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <div className="skeleton h-48 rounded-lg mb-4" />
      <div className="skeleton h-4 w-3/4 mb-2" />
      <div className="skeleton h-4 w-1/2" />
    </div>
  );
}

export function LoadingError({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-96">
      <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
      <p className="text-neutral-text text-lg">{message}</p>
    </div>
  );
}
