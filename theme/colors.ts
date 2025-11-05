// theme/colors.ts
import { StyleSheet } from 'react-native';

export const colors = {
  rose50: '#fff1f3',
  rose100: '#ffe4e9',
  rose500: '#f43f5e',
  rose600: '#e11d48',
  neutral50: '#f9fafb',
  neutral200: '#e5e7eb',
  neutral600: '#4b5563',
  neutral900: '#111827',
  white: '#ffffff',
};

export const stylesBase = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.neutral50 },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  hero: { width: '100%', alignItems: 'center', marginTop: 8 },
  logo: {
    fontSize: 40,
    fontWeight: '800',
    color: colors.rose500,
    letterSpacing: 0.5,
  },
  illustration: { width: '85%', height: 260, marginTop: 8 },
  content: { width: '100%', alignItems: 'center' },
  subtitle: {
    textAlign: 'center',
    color: colors.neutral600,
    fontSize: 16,
    marginBottom: 16,
  },
  primaryBtn: {
    width: '100%',
    height: 52,
    borderRadius: 16,
    backgroundColor: colors.rose500,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.rose500,
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 12,
  },
  primaryText: { color: colors.white, fontWeight: '700', fontSize: 16 },
  outlineBtn: {
    width: '100%',
    height: 52,
    borderRadius: 16,
    backgroundColor: colors.white,
    borderColor: colors.neutral200,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineText: { color: colors.neutral900, fontWeight: '700', fontSize: 16 },
  btnPressed: { opacity: 0.9 },
  signinWrap: { paddingVertical: 20 },
});
export default colors;
