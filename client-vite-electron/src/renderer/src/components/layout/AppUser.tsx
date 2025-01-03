//@ts-ignore
import { useAuth } from "@/context/AuthContext";
import {
  Button,
  makeStyles,
  Menu,
  MenuItem,
  MenuList,
  MenuPopover,
  MenuTrigger,
} from "@fluentui/react-components";
import {
  bundleIcon,
  PersonFilled,
  PersonRegular,
  SignOutFilled,
  SignOutRegular,
} from "@fluentui/react-icons";

import { SettingsFilled, SettingsRegular } from "@fluentui/react-icons";

const LogOutIcon = bundleIcon(SignOutFilled, SignOutRegular);
const SettingsIcon = bundleIcon(SettingsFilled, SettingsRegular);
const useStyles = makeStyles({
  BannerAvatar: {},
  BannerText: {
    "@media (max-width: 768px)": {
      display: "none",
    },
  },
});
const Person = bundleIcon(PersonFilled, PersonRegular);

const AppUser = ({ hideUsername }: { hideUsername?: boolean }) => {
  const { user, logout } = useAuth();

  const actions = [
    {
      key: "Sign out",
      title: "Sign out",
      onClick: logout,
      icon: <LogOutIcon />,
    },
    {
      key: "Settings",
      title: "Settings",
      onClick: () => {},
      icon: <SettingsIcon />,
    },
  ];
  const styles = useStyles();
  return (
    <Menu>
      <MenuTrigger>
        <Button icon={<Person />} appearance="subtle">
          <span className={styles.BannerText}>
            {hideUsername ? null : user?.username || "Guest"}
          </span>
        </Button>
      </MenuTrigger>
      <MenuPopover>
        <MenuList>
          {actions.map(({ title, icon, key, onClick, ...rest }) => (
            <MenuItem key={key} icon={icon} onClick={onClick} {...rest}>
              {title}
            </MenuItem>
          ))}
        </MenuList>
      </MenuPopover>
    </Menu>
  );
};

export default AppUser;
