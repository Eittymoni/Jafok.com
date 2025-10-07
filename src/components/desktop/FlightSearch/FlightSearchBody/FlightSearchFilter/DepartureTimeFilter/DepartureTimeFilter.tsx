import React from "react";
import { Box, Slider, Typography } from "@mui/material";

interface DepartureTimeProps {
  value: number[];
  onChange: (_event: Event, newValue: number | number[]) => void;
  formatTime: (hour: number) => string;
}

const DepartureTimeFilter: React.FC<DepartureTimeProps> = ({ value, onChange, formatTime }) => (
 <div className="py-2 border-b-2 border-b-gray-light">
<Box sx={{ mb: 3 }}>
    <Typography sx={{ fontWeight: 600, fontSize: "0.875rem", color: "#111827", mb: 1.5 }}>
      Departure Time
    </Typography>
    <Typography sx={{ fontSize: "0.75rem", color: "#4b5563", mb: 1.5 }}>
      Mon {formatTime(value[0])} - Tue {formatTime(value[1])}
    </Typography>
    <Slider
      value={value}
      onChange={onChange}
      min={0}
      max={24}
      step={1}
      marks
      sx={{
        color: "#22d3ee",
        "& .MuiSlider-thumb": {
          width: 16,
          height: 16,
          bgcolor: "white",
          border: "3px solid #22d3ee",
          boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
        },
        "& .MuiSlider-track": { height: 4, bgcolor: "#22d3ee" },
        "& .MuiSlider-rail": { height: 4, bgcolor: "#e5e7eb" },
      }}
    />
  </Box>
 </div>
 
);

export default DepartureTimeFilter;
