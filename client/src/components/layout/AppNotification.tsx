//@ts-ignore
import {
  Button,
  Menu,
  MenuItem,
  MenuList,
  MenuPopover,
  MenuTrigger,
} from "@fluentui/react-components";
import {
  AlertFilled,
  AlertRegular,
  bundleIcon,
  SignOutFilled,
  SignOutRegular,
} from "@fluentui/react-icons";

const SignOut = bundleIcon(SignOutFilled, SignOutRegular);
const Alert = bundleIcon(AlertFilled, AlertRegular);
const AppNotification = () => {
  return (
    <Menu>
      <MenuTrigger>
        <Button icon={<Alert />} appearance="subtle"></Button>
      </MenuTrigger>
      <MenuPopover>
        <MenuList>
          <MenuItem icon={<SignOut />}>THis is ntif</MenuItem>
        </MenuList>
      </MenuPopover>
    </Menu>
  );
};

export default AppNotification;
