import styles from './BookingSkeleton.module.css';

export function BookingSkeleton({ count = 3, label = 'Loading booking information' }: { count?: number; label?: string }) {
  return (
    <div className={styles.skeletons} role="status">
      <span className="sr-only">{label}</span>
      {Array.from({ length: count }, (_, index) => (
        <span key={index} className={styles.skeleton} aria-hidden="true" />
      ))}
    </div>
  );
}
