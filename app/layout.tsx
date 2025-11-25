import Link from "next/link";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <title>MANGO Range</title>
      </head>
      <body>
        <main style={{ fontFamily: "system-ui", padding: 20 }}>
          <h1>MANGO Technical Test</h1>
          <p>Select an exercise from the navigation menu.</p>
          <ul>
            <li>
              <Link href="/exercise1">Exercise 1: Normal Range</Link>
            </li>
            <li>
              <Link href="/exercise2">Exercise 2: Fixed Values Range</Link>
            </li>
          </ul>
          {children}
        </main>
      </body>
    </html>
  );
}
