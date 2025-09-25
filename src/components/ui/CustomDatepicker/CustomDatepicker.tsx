import * as React from "react";
import { DatePicker, DatePickerProps } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import './CustomDatepicker.css'

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface CustomDatePickerProps extends Partial<DatePickerProps> { }

const CustomDatePicker: React.FC<CustomDatePickerProps> = (props) => {
    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
                {...props}
                defaultValue={props.defaultValue || dayjs()}
                slotProps={{
                    textField: {
                        className: "custom-datepicker",
                        InputLabelProps: {
                            className: "!text-primary text-xs",
                        },
                        ...props.slotProps?.textField,
                    },
                }}
            />
        </LocalizationProvider>
    );
};

export default CustomDatePicker;
