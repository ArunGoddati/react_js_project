import "./index.css"
const filtersSection = () => {
    return (
    <div className="filter-container">
        <select className="dropdown">
            <option disabled selected>Expertise</option>
            <option>4 years</option>
            <option>3 years</option>
            <option>2 years</option>
        </select>
        <select className="dropdown">
            <option disabled selected>Gender</option>
            <option>Male</option>
            <option>Female</option>
        </select>
        <select className="dropdown">
            <option disabled selected>Fees</option>
            <option>500</option>
            <option>800</option>
            <option>1000</option>
        </select>
        <select className="dropdown">
            <option disabled selected>Languages</option>
            <option>Telugu</option>
            <option>English</option>
            <option>Hindhi</option>
        </select>
    </div>
  );
}

export default filtersSection;