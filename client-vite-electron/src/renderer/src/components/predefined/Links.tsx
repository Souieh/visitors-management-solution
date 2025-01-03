import {
  bundleIcon,
  PeopleFilled,
  PeopleRegular,
  PersonAddFilled,
  PersonAddRegular,
} from "@fluentui/react-icons";
import CustomLink, { CustomLinkPropsType } from "../usable/CustomLink";

const People = bundleIcon(PeopleFilled, PeopleRegular);
const PersonAdd = bundleIcon(PersonAddFilled, PersonAddRegular);

type GoToButtonProp = Omit<CustomLinkPropsType, "to" | "icon">;

export const VisitorsListPageLink = (props: GoToButtonProp) => (
  <CustomLink
    {...props}
    to={"/visitors"}
    title={props.title ?? "Go to visitors page"}
    icon={<People />}
  />
);

export const NewVisitorPageLink = (props: GoToButtonProp) => (
  <CustomLink
    {...props}
    to={"/new-visitor"}
    title={props.title ?? "Add new visitor"}
    icon={<PersonAdd />}
  />
);
