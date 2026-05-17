

export default function RootLayout({ children }) {
  return (
    <html>
       <body>
        <p>this is layout.js inside body</p>
        {children}
      </body>
    </html>
  );
}
