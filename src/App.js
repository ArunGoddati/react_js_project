import HeaderSection from './components/headerSection';
import UserInputSection from './components/userInputSection';
import FiltersSection from './components/filtersSection';
import BookingCards from './components/bookingCards';
import './App.css';

function App() {
  return (
    <div className="bigContainer">
      <HeaderSection />
      <UserInputSection />
      <FiltersSection />
      <BookingCards />
    </div>
  );
}

export default App;
