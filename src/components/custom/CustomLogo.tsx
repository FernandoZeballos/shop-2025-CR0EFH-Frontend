import Link from "next/link";
import Image from "next/image";

interface Props {
  subtitle?: string;
}

export const CustomLogo = ({ subtitle }: Props) => {
  return (
    <Link href="/" className="flex items-center whitespace-nowrap gap-2">
      <Image
        src="/logo.jpg?v=2"
        alt="Mirian Logo"
        width={140}
        height={50}
        className="h-10 w-auto object-contain rounded-sm"
        priority
        unoptimized
      />
      {subtitle && (
        <span className="text-muted-foreground text-sm font-medium">
          {subtitle}
        </span>
      )}
    </Link>
  );
};
