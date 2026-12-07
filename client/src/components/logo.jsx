import { useTheme } from "@/context/ThemeContext";
import logoLight from "../../public/logo1.png";
import logoDark from "../../public/logo1-dark.png";

const Logo = ({ alt = "logo", ...props }) => {
  const { resolvedTheme } = useTheme();
  return (
    <img src={resolvedTheme === "dark" ? logoDark : logoLight} alt={alt} {...props} />
  );
};

export default Logo;
