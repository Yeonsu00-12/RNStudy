import {storageKeys} from '@/constants/key';
import useThemeStore, {Theme} from '@/store/theme';
import {getEncryptStorage, setEncryptStorage} from '@/utils/encryptStorage';
import {useEffect} from 'react';
import {useColorScheme} from 'react-native';

export default function useThemeStorage() {
  const systemMode = useColorScheme();
  const {theme, isSystem, setTheme, setSystemTheme} = useThemeStore();
  const setMode = async (mode: Theme) => {
    await setEncryptStorage(storageKeys.THEME_MODE, mode);
    setTheme(mode);
  };

  const setSystem = async (flag: boolean) => {
    await setEncryptStorage(storageKeys.THEME_SYSTEM, flag);
    setSystemTheme(flag);
  };

  useEffect(() => {
    (async () => {
      const mode = (await getEncryptStorage(storageKeys.THEME_MODE)) ?? 'light';
      const systemMode =
        (await getEncryptStorage(storageKeys.THEME_SYSTEM)) ?? false;

      const newMode = systemMode ? systemMode : mode;
      setTheme(newMode);
      setSystemTheme(systemMode);
    })();
  }, [setTheme, setSystemTheme, systemMode]);

  return {theme, isSystem, setMode, setSystem};
}
