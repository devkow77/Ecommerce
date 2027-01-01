import { Menu, X } from "lucide-react";

interface MobileMenuButtonProps {
  isOpen: boolean;
  onToggle: () => void;
}

const MobileMenuButton = ({ isOpen, onToggle }: MobileMenuButtonProps) => {
  return (
    <button
      type="button"
      className="flex size-10 cursor-pointer items-center justify-center rounded-full text-black md:hidden"
      onClick={onToggle}
    >
      {isOpen ? <X className="size-6" /> : <Menu className="size-6" />}
    </button>
  );
};

export default MobileMenuButton;
