
import { StyleSheet } from 'react-native';

export const GREEN = '#005A32';
export const TEXT = '#101010';
export const MUTED = '#81919A';
export const FIELD = '#F1F1F2';

export const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  scroll: {
    flexGrow: 1,
    paddingBottom: 24,
  },

  // Header
  header: {
    height: 124,
    backgroundColor: GREEN,
    borderBottomLeftRadius: 29,
    borderBottomRightRadius: 29,
    paddingTop: 52,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '500',
    letterSpacing: 0.3,
  },

  back: {
    position: 'absolute',
    left: 20,
    top: 56,
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },

  backIcon: {
    width: 36,
    height: 36,
  },

  // Logo
  logo: {
    width: 100,
    height: 118,
    alignSelf: 'center',
    resizeMode: 'contain',
    borderRadius: 25,
    marginTop: 18,
    marginBottom: 12,
  },

  // Form
  form: {
    paddingHorizontal: 20,
  },

  fieldGroup: {
    marginBottom: 16,
  },

  label: {
    color: TEXT,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 11,
  },

  input: {
    height: 50,
    borderRadius: 20,
    backgroundColor: FIELD,
    paddingHorizontal: 20,
    color: TEXT,
    fontSize: 14,
  },

  inputWithIcon: {
    flex: 1,
    height: 50,
    paddingHorizontal: 20,
    color: TEXT,
    fontSize: 14,
  },

  eyeButton: {
    width: 48,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },

  eyeText: {
    color: MUTED,
    fontSize: 19,
  },

  inputRow: {
    height: 50,
    borderRadius: 20,
    backgroundColor: FIELD,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },

  phoneRow: {
    flexDirection: 'row',
    gap: 8,
  },

  flag: {
    width: 57,
    height: 50,
    borderRadius: 18,
    backgroundColor: FIELD,
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 21,
  },

  // Remember and forgot password
  helperRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: -3,
    marginBottom: 46,
  },

  remember: {
    color: MUTED,
    fontSize: 14,
  },

  link: {
    color: GREEN,
    fontSize: 14,
    fontWeight: '500',
  },

  // Buttons
  button: {
    height: 50,
    backgroundColor: GREEN,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },

  // Social login
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
  },

  divider: {
    height: 1.5,
    backgroundColor: '#B9C2C6',
    width: '24%',
  },

  dividerText: {
    color: MUTED,
    fontSize: 14,
    marginHorizontal: 24,
  },

  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 22,
    marginTop: 22,
  },

  socialCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#F3F3F3',
    alignItems: 'center',
    justifyContent: 'center',
  },

  socialIcon: {
    width: 28,
    height: 28,
  },

  // Footer
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },

  footerMuted: {
    color: MUTED,
    fontSize: 15,
  },

  // Email verification
  otpIntro: {
    color: TEXT,
    fontSize: 16,
    marginTop: 17,
    marginBottom: 22,
  },

  otpDesc: {
    color: MUTED,
    fontSize: 14,
    lineHeight: 22,
  },

  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 7,
    marginTop: 20,
  },

  otpBox: {
    flex: 1,
    height: 51,
    borderRadius: 9,
    backgroundColor: FIELD,
    textAlign: 'center',
    fontSize: 16,
    color: TEXT,
  },

  smallText: {
    color: MUTED,
    fontSize: 14,
    marginTop: 12,
  },
});
