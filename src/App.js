import './App.css';
import Footer from './components/footer';
import Header from './components/header';
import RoutesWrapper from './components/routes';
import Home from './routes/home';

function App() {
  return (
    <div className="App">
      <Header/>
      {/* <Home/> */}
      <RoutesWrapper/>
      <Footer/>
    </div>
  );
}

export default App;
