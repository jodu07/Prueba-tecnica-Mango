export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>MANGO Range</title>
      </head>
      <body>
        <main style={{ fontFamily: 'system-ui', padding: 20 }}>
          <h1>MANGO Technical Test</h1>
          <nav>
            <a href="/exercise1" style={{ marginRight: 16 }}>Exercise 1</a>
            <a href="/exercise2">Exercise 2</a>
          </nav>
          {children}
        </main>
      </body>
    </html>
  );
}