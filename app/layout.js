import "./globals.css";

export const metadata = {
  title: "Amir Moavia | Software Developer",
  description:
    "Amir Moavia is a Computer Science student at Abdul Wali Khan University Mardan, building practical software projects with C++, JavaScript and AI.",
  applicationName: "Amir Moavia Portfolio",
  metadataBase: new URL("https://amir-moavia.github.io"),
  openGraph: {
    title: "Amir Moavia | Software Developer",
    description:
      "Selected software projects, technical interests and learning journey of Amir Moavia.",
    url: "https://amir-moavia.github.io/My-Portfolio/",
    siteName: "Amir Moavia",
    type: "website"
  },
  icons: {
    icon: "/favicon.svg"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
