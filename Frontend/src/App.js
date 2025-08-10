import React from 'react';
import { Provider } from 'react-redux';
import { createStore } from 'redux';

import Navbar from './shared/Navbar/Navbar';
import Footer from './shared/Footer/Footer';
import HomeContainer from './Components/MianHome/HomeContainer';
import Offer from './Components/MainOffer/offer';
import AboutUniversity from './Components/AboutUniversity/aboutUniversity';
import GalleryPhoto from './Components/CampusPhotos/GalleryPhoto';
import Testimonials from './Components/Testimonials/Testimonials';
import Contact from './Components/ContactUs/Contact';

import reducer from './Components/MianHome/reducers';
import { fetchData } from './Components/MianHome/actions';
import data from './Components/MianHome/data.json';

const store = createStore(reducer);
store.dispatch(fetchData(data)); // Initial data dispatch

function App() {
  return (
    <Provider store={store}>
      <div className="App">
        <HomeContainer />
        <Navbar />
        <Offer />
        <AboutUniversity />
        <GalleryPhoto />
        <Testimonials />
        <Contact />
        <Footer />
      </div>
    </Provider>
  );
}

export default App;
