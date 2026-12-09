import { TextStyle } from 'react-native';

/**
 * Tasarımda Poppins kullanılıyor. Font dosyaları eklendiğinde
 * `fontFamily` değeri buradan tek noktadan güncellenebilir.
 */
const fontFamily: string | undefined = undefined;

export const typography = {
  title: { fontFamily, fontSize: 22, fontWeight: '600' },
  heading: { fontFamily, fontSize: 20, fontWeight: '600' },
  body: { fontFamily, fontSize: 16, fontWeight: '500' },
  caption: { fontFamily, fontSize: 14, fontWeight: '400' },
  small: { fontFamily, fontSize: 13, fontWeight: '500' },
} satisfies Record<string, TextStyle>;
