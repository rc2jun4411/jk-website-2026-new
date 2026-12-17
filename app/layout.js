import '../src/index.css';
import '../src/App.css';
import '../src/components/Nav.css';
import Nav from '../src/components/Nav';
import Header from '../src/components/Header';
import Footer from '../src/components/Footer';

export const metadata = {
  title: 'JK Website 2026',
  description: 'JK Website',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>
        <div className="App">
          <Nav />
          <Header />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
