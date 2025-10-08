'use client';

import { useState } from 'react';

import { FilterOption, SearchFilterProps } from './FlightSearchFilter.Interface';
import StopFilter from './StopFilter/StopFilter';
import AirlinesFilter from './AirlinesFilter/AirlinesFilter';
import BaggageFilter from './BaggageFilter/BaggageFilter';
import DepartureTimeFilter from './DepartureTimeFilter/DepartureTimeFilter';
import ArrivalTimeFilter from './ArrivalTimeFilter/ArrivalTimeFilter';
import AirportFilter from './AirportFilter/AirportFilter';
import FilterButtons from './FilterButtons/FilterButtons';

const SearchFilter:React.FC<SearchFilterProps> = ({onClose}) => {
  const [stops, setStops] = useState<string[]>([]);
  const [airlines, setAirlines] = useState<string[]>([]);
  const [baggage, setBaggage] = useState<string[]>([]);
  const [departureAirports, setDepartureAirports] = useState<string[]>([]);
  const [arrivalAirports, setArrivalAirports] = useState<string[]>([]);
  const [departureTime, setDepartureTime] = useState<number[]>([5, 12]);
  const [arrivalTime, setArrivalTime] = useState<number[]>([5, 12]);

  // Data Arrays
  const stopsOptions: FilterOption[] = [
    { id: 'nonstop', label: 'Nonstop', count: 23, price: 110 },
    { id: '1stop', label: '1 Stop', count: 4, price: 324 },
    { id: '2stops', label: '2+ Stops', count: 2, price: 343 },
  ];

  const airlinesOptions: FilterOption[] = [
    { id: 'qatar', label: 'Qatar Airways', price: 303 },
    { id: 'saudia', label: 'Saudia Airlines', price: 160 },
    { id: 'malindo', label: 'Malindo Airways', price: 112 },
    { id: 'indigo', label: 'Indigo', price: 123 },
    { id: 'usbangla', label: 'US Bangla', price: 190 },
  ];

  const baggageOptions: FilterOption[] = [
    { id: 'carryon', label: 'Carry-on bag', price: 153 },
    { id: 'checked', label: 'Checked bag', price: 99 },
  ];

  const departureAirportsOptions: FilterOption[] = [
    { id: 'lcv', label: 'LCV, London', count: 11, price: 221 },
    { id: 'lhr', label: 'LHR, London', count: 19, price: 143 },
  ];

  const arrivalAirportsOptions: FilterOption[] = [
    { id: 'nbo', label: 'NBO, Nairobi', count: 32, price: 122 },
    { id: 'wil', label: 'WIL, Nairobi', count: 21, price: 107 },
  ];

  // Utility handlers
  const handleToggle = (value: string, currentState: string[], setState: (state: string[]) => void) => {
    setState(
      currentState.includes(value)
        ? currentState.filter((item) => item !== value)
        : [...currentState, value]
    );
  };

  const handleReset = () => {
    setStops([]);
    setAirlines([]);
    setBaggage([]);
    setDepartureAirports([]);
    setArrivalAirports([]);
    setDepartureTime([5, 12]);
    setArrivalTime([5, 12]);
  };

  const formatTime = (hour: number) => {
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${displayHour}:00 ${period}`;
  };

  return (
    <div className="md:w-64 w-48 bg-white border border-gray-200 rounded-xl shadow-sm">
      <div className="bg-primary text-white font-semibold text-sm px-4 py-2 rounded-t-xl flex justify-between ">
        Filter By
        {onClose && (
    <button
      onClick={onClose}
      className="text-white text-lg hover:text-gray-200"
    >
      ✕
    </button>
  )}
      </div>

      <div className="p-4 space-y-6">
        <StopFilter stops={stops} setStops={setStops} options={stopsOptions} handleToggle={handleToggle} />
        <AirlinesFilter airlines={airlines} setAirlines={setAirlines} options={airlinesOptions} handleToggle={handleToggle} />
        <BaggageFilter baggage={baggage} setBaggage={setBaggage} options={baggageOptions} handleToggle={handleToggle} />
        <DepartureTimeFilter value={departureTime} onChange={(_e, v) => setDepartureTime(v as number[])} formatTime={formatTime} />
        <ArrivalTimeFilter value={arrivalTime} onChange={(_e, v) => setArrivalTime(v as number[])} formatTime={formatTime} />
        <AirportFilter title="Departure Airports" selected={departureAirports} setSelected={setDepartureAirports} options={departureAirportsOptions} handleToggle={handleToggle} />
        <AirportFilter title="Arrival Airports" selected={arrivalAirports} setSelected={setArrivalAirports} options={arrivalAirportsOptions} handleToggle={handleToggle} />
        <FilterButtons onReset={handleReset} />
      </div>
    </div>
  );
};

export default SearchFilter;
