import { ACTION_ICONS } from '../../../../library/icons/actions-icons.constant';
import { DEVELOPMENT_ICONS } from '../../../../library/icons/development-icons.constant';
import { INTERFACE_ICONS } from '../../../../library/icons/interface-icons.constant';
import { LOCATION_ICONS } from '../../../../library/icons/location-icons.constant';
import { STATUS_ICONS } from '../../../../library/icons/status-icons.constant';
import { USER_ICONS } from '../../../../library/icons/users-icons.constant';
import { UTILITY_ICONS } from '../../../../library/icons/utility-icons.constant';
import { HomeToggleIcons } from '../models/home.model';

export function getHomeIcons(): HomeToggleIcons {
  return {
    account: USER_ICONS.userCircle,
    profile: USER_ICONS.user,
    roles: USER_ICONS.users,
    cursor: LOCATION_ICONS.navigation,
    eyedropper: LOCATION_ICONS.locate,
    feather: ACTION_ICONS.edit,
    lightning: UTILITY_ICONS.zap,
    wand: ACTION_ICONS.sliders,
    screwdriver: DEVELOPMENT_ICONS.code,
    cancel: STATUS_ICONS.xCircle,
    globe: LOCATION_ICONS.globe,
    selectedLanguage: STATUS_ICONS.checkCircle,
    language: LOCATION_ICONS.globe,
    light: INTERFACE_ICONS.sun,
    dark: INTERFACE_ICONS.moon,
    auth: USER_ICONS.lock,
    logout: USER_ICONS.logOut,
    login: USER_ICONS.logIn,
  };
}
