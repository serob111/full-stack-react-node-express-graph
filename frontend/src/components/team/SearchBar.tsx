import { IconButton, InputAdornment, TextField } from "@mui/material";
import { Clear, Search } from "@mui/icons-material";

type SearchBarProps = {
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
  onClear: () => void;
};

export function SearchBar({ value, placeholder, onChange, onClear }: SearchBarProps) {
  return (
    <TextField
      fullWidth
      placeholder={placeholder ?? "Search"}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <Search sx={{ color: "text.secondary" }} />
          </InputAdornment>
        ),
        endAdornment: (
          <InputAdornment position="end">
            <IconButton onClick={onClear} aria-label="Clear search">
              <Clear />
            </IconButton>
          </InputAdornment>
        ),
      }}
    />
  );
}
