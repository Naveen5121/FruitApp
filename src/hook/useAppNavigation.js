import { useNavigation } from "@react-navigation/native";

export default function useAppNavigation() {
  const navigation = useNavigation();

  return {
    navigate: (screen, params = {}) => navigation.navigate(screen, params),

    replace: (screen, params = {}) => navigation.replace(screen, params),

    resetTo: (screen) =>
      navigation.reset({
        index: 0,
        routes: [{ name: screen }],
      }),

    goBack: () => navigation.goBack(),
  };
}
