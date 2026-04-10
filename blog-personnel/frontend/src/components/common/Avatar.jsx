export default function Avatar({ name, size = 'md', variant = 'mint' }) {
  const sizes = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-2xl',
    xxl: 'w-20 h-20 text-3xl',
  };

  const variants = {
    mint: 'from-[#4a9a8a] to-[#2eb89a]',
    blue: 'from-[#5b7fa6] to-[#4a9a8a]',
    red: 'from-[#ef4444] to-[#dc2626]',
    purple: 'from-[#7c3aed] to-[#6d28d9]',
    mixed: 'from-[#5b7fa6] via-[#4a9a8a] to-[#2eb89a]',
  };

  return (
    <div
      className={`${sizes[size]} bg-gradient-to-br ${variants[variant]} rounded-full flex items-center justify-center text-white font-bold shadow-md`}
    >
      {name?.charAt(0).toUpperCase()}
    </div>
  );
}