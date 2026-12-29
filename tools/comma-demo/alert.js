// React Native's Alert does nothing on the web, so show it as an iOS-style box.
import { Alert } from 'react-native';

Alert.alert = (title, text, buttons, options) => {
  const list = buttons?.length ? buttons : [{ text: 'OK' }];
  const shade = document.createElement('div');
  shade.style.cssText = 'position:fixed;inset:0;z-index:99999;display:grid;place-items:center;padding:24px;background:rgba(0,0,0,.4);font-family:system-ui,sans-serif';
  const box = document.createElement('div');
  box.setAttribute('role', 'alertdialog');
  box.style.cssText = 'width:100%;max-width:290px;overflow:hidden;border-radius:18px;background:#fff;color:#1C1C1E;text-align:center;box-shadow:0 12px 40px rgba(0,0,0,.25)';
  const words = document.createElement('div');
  words.style.cssText = 'padding:20px 18px 16px';
  const heading = document.createElement('div');
  heading.style.cssText = 'font-weight:700;font-size:17px';
  heading.textContent = title ?? '';
  words.append(heading);
  if (text) {
    const body = document.createElement('div');
    body.style.cssText = 'margin-top:6px;font-size:14px;line-height:1.4;white-space:pre-line;color:#555';
    body.textContent = text;
    words.append(body);
  }
  const row = document.createElement('div');
  row.style.cssText = `display:flex;flex-direction:${list.length > 2 ? 'column' : 'row'};border-top:1px solid #ECEAE3`;
  const close = () => shade.remove();
  list.forEach((button) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.textContent = button.text;
    el.style.cssText = `flex:1;padding:13px 8px;border:0;border-top:${list.length > 2 ? '1px solid #ECEAE3' : '0'};background:none;cursor:pointer;font:600 16px system-ui;color:${button.style === 'destructive' ? '#D94F4F' : '#4A7C59'}`;
    el.onclick = () => { close(); button.onPress?.(); };
    row.append(el);
  });
  if (options?.cancelable) shade.onclick = (event) => event.target === shade && close();
  box.append(words, row);
  shade.append(box);
  document.body.append(shade);
};
