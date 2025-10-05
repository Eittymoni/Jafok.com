
    'use client';

import { useState } from 'react';
import {
  Checkbox,
  FormControlLabel,
  Button,
  Slider,
  Box,
  Typography,
} from '@mui/material';

interface FilterOption {
  id: string;
  label: string;
  count?: number;
  price?: number;
}

export default function SearchFilter() {
  const [stops, setStops] = useState<string[]>([]);
  const [airlines, setAirlines] = useState<string[]>([]);
  const [baggage, setBaggage] = useState<string[]>([]);
  const [departureAirports, setDepartureAirports] = useState<string[]>([]);
  const [arrivalAirports, setArrivalAirports] = useState<string[]>([]);
  const [departureTime, setDepartureTime] = useState<number[]>([5, 12]);
  const [arrivalTime, setArrivalTime] = useState<number[]>([5, 12]);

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

  const handleToggle = (
    value: string,
    currentState: string[],
    setState: (state: string[]) => void
  ) => {
    if (currentState.includes(value)) {
      setState(currentState.filter((item) => item !== value));
    } else {
      setState([...currentState, value]);
    }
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

  const handleDepartureTimeChange = (_event: Event, newValue: number | number[]) => {
    setDepartureTime(newValue as number[]);
  };

  const handleArrivalTimeChange = (_event: Event, newValue: number | number[]) => {
    setArrivalTime(newValue as number[]);
  };

  return (
    <Box
      sx={{
        width: 180,
        bgcolor: 'white',
        border: '1px solid #e5e7eb',
        borderRadius: 2,
        boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)',
      }}
    >
      <Box
        sx={{
          bgcolor: '#22d3ee',
          color: 'white',
          fontWeight: 600,
          fontSize: '0.875rem',
          px: 2,
          py: 1.5,
          borderRadius: '8px 8px 0 0',
        }}
      >
        Filter By
      </Box>

      <Box sx={{ p: 2 }}>
        <Box sx={{ mb: 3 }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 1.5,
            }}
          >
            <Typography sx={{ fontWeight: 600, fontSize: '0.875rem', color: '#111827' }}>
              Stop
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: '#6b7280' }}>From</Typography>
          </Box>
          <Box>
            {stopsOptions.map((option) => (
              <Box
                key={option.id}
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 1,
                }}
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={stops.includes(option.id)}
                      onChange={() => handleToggle(option.id, stops, setStops)}
                      sx={{
                        p: 0,
                        mr: 1,
                        '& .MuiSvgIcon-root': { fontSize: 18 },
                      }}
                    />
                  }
                  label={
                    <Typography sx={{ fontSize: '0.75rem', color: '#374151' }}>
                      {option.label}
                      {option.count && (
                        <span style={{ color: '#6b7280' }}>({option.count})</span>
                      )}
                    </Typography>
                  }
                  sx={{ m: 0 }}
                />
                <Typography sx={{ fontSize: '0.75rem', fontWeight: 500, color: '#111827' }}>
                  ${option.price}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 1.5,
            }}
          >
            <Typography sx={{ fontWeight: 600, fontSize: '0.875rem', color: '#111827' }}>
              Airlines
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: '#6b7280' }}>From</Typography>
          </Box>
          <Box>
            {airlinesOptions.map((option) => (
              <Box
                key={option.id}
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 1,
                }}
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={airlines.includes(option.id)}
                      onChange={() => handleToggle(option.id, airlines, setAirlines)}
                      sx={{
                        p: 0,
                        mr: 1,
                        '& .MuiSvgIcon-root': { fontSize: 18 },
                      }}
                    />
                  }
                  label={
                    <Typography sx={{ fontSize: '0.75rem', color: '#374151' }}>
                      {option.label}
                    </Typography>
                  }
                  sx={{ m: 0 }}
                />
                <Typography sx={{ fontSize: '0.75rem', fontWeight: 500, color: '#111827' }}>
                  ${option.price}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 1.5,
            }}
          >
            <Typography sx={{ fontWeight: 600, fontSize: '0.875rem', color: '#111827' }}>
              Travel and Baggage
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: '#6b7280' }}>From</Typography>
          </Box>
          <Box>
            {baggageOptions.map((option) => (
              <Box
                key={option.id}
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 1,
                }}
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={baggage.includes(option.id)}
                      onChange={() => handleToggle(option.id, baggage, setBaggage)}
                      sx={{
                        p: 0,
                        mr: 1,
                        '& .MuiSvgIcon-root': { fontSize: 18 },
                      }}
                    />
                  }
                  label={
                    <Typography sx={{ fontSize: '0.75rem', color: '#374151' }}>
                      {option.label}
                    </Typography>
                  }
                  sx={{ m: 0 }}
                />
                <Typography sx={{ fontSize: '0.75rem', fontWeight: 500, color: '#111827' }}>
                  ${option.price}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Typography sx={{ fontWeight: 600, fontSize: '0.875rem', color: '#111827', mb: 1.5 }}>
            Departure Time
          </Typography>
          <Typography sx={{ fontSize: '0.75rem', color: '#4b5563', mb: 1.5 }}>
            Mon {formatTime(departureTime[0])} - Tue {formatTime(departureTime[1])}
          </Typography>
          <Slider
            value={departureTime}
            onChange={handleDepartureTimeChange}
            min={0}
            max={24}
            step={1}
            sx={{
              color: '#22d3ee',
              '& .MuiSlider-thumb': {
                width: 16,
                height: 16,
                bgcolor: '#22d3ee',
                border: '2px solid white',
                boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                '&:hover': {
                  boxShadow: '0 0 0 8px rgba(34, 211, 238, 0.16)',
                },
              },
              '& .MuiSlider-track': {
                height: 4,
                bgcolor: '#22d3ee',
              },
              '& .MuiSlider-rail': {
                height: 4,
                bgcolor: '#e5e7eb',
              },
            }}
          />
        </Box>

        <Box sx={{ mb: 3 }}>
          <Typography sx={{ fontWeight: 600, fontSize: '0.875rem', color: '#111827', mb: 1.5 }}>
            Arrival Time
          </Typography>
          <Typography sx={{ fontSize: '0.75rem', color: '#4b5563', mb: 1.5 }}>
            Mon {formatTime(arrivalTime[0])} - Tue {formatTime(arrivalTime[1])}
          </Typography>
          <Slider
            value={arrivalTime}
            onChange={handleArrivalTimeChange}
            min={0}
            max={24}
            step={1}
            sx={{
              color: '#22d3ee',
              '& .MuiSlider-thumb': {
                width: 16,
                height: 16,
                bgcolor: '#22d3ee',
                border: '2px solid white',
                boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                '&:hover': {
                  boxShadow: '0 0 0 8px rgba(34, 211, 238, 0.16)',
                },
              },
              '& .MuiSlider-track': {
                height: 4,
                bgcolor: '#22d3ee',
              },
              '& .MuiSlider-rail': {
                height: 4,
                bgcolor: '#e5e7eb',
              },
            }}
          />
        </Box>

        <Box sx={{ mb: 3 }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 1.5,
            }}
          >
            <Typography sx={{ fontWeight: 600, fontSize: '0.875rem', color: '#111827' }}>
              Departure Airports
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: '#6b7280' }}>From</Typography>
          </Box>
          <Box>
            {departureAirportsOptions.map((option) => (
              <Box
                key={option.id}
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 1,
                }}
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={departureAirports.includes(option.id)}
                      onChange={() =>
                        handleToggle(option.id, departureAirports, setDepartureAirports)
                      }
                      sx={{
                        p: 0,
                        mr: 1,
                        '& .MuiSvgIcon-root': { fontSize: 18 },
                      }}
                    />
                  }
                  label={
                    <Typography sx={{ fontSize: '0.75rem', color: '#374151' }}>
                      {option.label}
                      {option.count && (
                        <span style={{ color: '#6b7280' }}> ({option.count})</span>
                      )}
                    </Typography>
                  }
                  sx={{ m: 0 }}
                />
                <Typography sx={{ fontSize: '0.75rem', fontWeight: 500, color: '#111827' }}>
                  ${option.price}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 1.5,
            }}
          >
            <Typography sx={{ fontWeight: 600, fontSize: '0.875rem', color: '#111827' }}>
              Arrival Airports
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: '#6b7280' }}>From</Typography>
          </Box>
          <Box>
            {arrivalAirportsOptions.map((option) => (
              <Box
                key={option.id}
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 1,
                }}
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={arrivalAirports.includes(option.id)}
                      onChange={() =>
                        handleToggle(option.id, arrivalAirports, setArrivalAirports)
                      }
                      sx={{
                        p: 0,
                        mr: 1,
                        '& .MuiSvgIcon-root': { fontSize: 18 },
                      }}
                    />
                  }
                  label={
                    <Typography sx={{ fontSize: '0.75rem', color: '#374151' }}>
                      {option.label}
                      {option.count && (
                        <span style={{ color: '#6b7280' }}> ({option.count})</span>
                      )}
                    </Typography>
                  }
                  sx={{ m: 0 }}
                />
                <Typography sx={{ fontSize: '0.75rem', fontWeight: 500, color: '#111827' }}>
                  ${option.price}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Box sx={{ display: 'flex', gap: 1, pt: 1 }}>
          <Button
            onClick={handleReset}
            sx={{
              flex: 1,
              color: '#22d3ee',
              fontSize: '0.75rem',
              fontWeight: 500,
              textTransform: 'none',
              '&:hover': {
                bgcolor: '#ecfeff',
              },
            }}
          >
            Reset
          </Button>
          <Button
            variant="contained"
            sx={{
              flex: 1,
              bgcolor: '#22d3ee',
              fontSize: '0.75rem',
              fontWeight: 500,
              textTransform: 'none',
              '&:hover': {
                bgcolor: '#06b6d4',
              },
            }}
          >
            Apply Filters
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
 
 

