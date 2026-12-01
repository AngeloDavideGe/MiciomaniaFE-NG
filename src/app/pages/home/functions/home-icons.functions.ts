import { getIconSafe } from '../../../../library/functions/icons.function';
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
    account: getIconSafe(USER_ICONS.userCircle),
    profile: getIconSafe(USER_ICONS.user),
    roles: getIconSafe(USER_ICONS.users),
    cursor: getIconSafe(LOCATION_ICONS.navigation),
    eyedropper: getIconSafe(LOCATION_ICONS.locate),
    feather: getIconSafe(ACTION_ICONS.edit),
    lightning: getIconSafe(UTILITY_ICONS.zap),
    wand: getIconSafe(ACTION_ICONS.sliders),
    screwdriver: getIconSafe(DEVELOPMENT_ICONS.code),
    cancel: getIconSafe(STATUS_ICONS.xCircle),
    globe: getIconSafe(LOCATION_ICONS.globe),
    selectedLanguage: getIconSafe(STATUS_ICONS.checkCircle),
    language: getIconSafe(LOCATION_ICONS.globe),
    light: getIconSafe(INTERFACE_ICONS.sun),
    dark: getIconSafe(INTERFACE_ICONS.moon),
    auth: getIconSafe(USER_ICONS.lock),
    logout: getIconSafe(USER_ICONS.logOut),
    login: getIconSafe(USER_ICONS.logIn),
  };
}
