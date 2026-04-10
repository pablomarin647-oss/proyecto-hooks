import Header from '../components/Header';
import Nav from '../components/Nav';
import Footer from '../components/Footer';

const Layout = ({ children }) => {
  return (
    <div className="layout-container">
      <Header />
      <Nav />
      <main className="content">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;