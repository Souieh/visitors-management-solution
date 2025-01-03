import { Button, ButtonProps } from "@fluentui/react-components";
import { Link, LinkProps, To } from "react-router-dom";

export interface CustomLinkPropsType {
  to: To;
  title?: string;
  icon?: ButtonProps["icon"];
  appearance?: ButtonProps["appearance"];
  size?: ButtonProps["size"];
  linkProps?: LinkProps;
  btnProps?: ButtonProps;
}
const CustomLink: React.FC<CustomLinkPropsType> = ({
  title,
  to,
  appearance = "transparent",
  size,
  btnProps = {},
  linkProps = {},
  icon,
}) => (
  <Link {...linkProps} to={to}>
    <Button {...btnProps} appearance={appearance} size={size} icon={icon}>
      {title}
    </Button>
  </Link>
);

export default CustomLink;
