import {
  Box,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Checkbox,
  FormControlLabel,
  Typography,
  Container,
  Paper,
  type SelectChangeEvent,
  CircularProgress,
  FormHelperText,
} from "@mui/material";
import { Component, type ChangeEvent, type FormEvent } from "react";

interface ICityData {
  country: string;
  cities: string[];
}

interface IApiResponse {
  error: boolean;
  msg: string;
  data: ICityData[];
}

interface IState {
  username: string;
  email: string;
  country: string;
  city: string;
  hasPhone: boolean;
  phone: string;

  allCountriesData: ICityData[];
  availableCities: string[];

  isLoading: boolean;
  errors: {
    [key: string]: string;
  };
}

export class UserForm extends Component<{}, IState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      username: "",
      email: "",
      country: "",
      city: "",
      hasPhone: false,
      phone: "",
      allCountriesData: [],
      availableCities: [],
      isLoading: false,
      errors: {},
    };
  }

  componentDidMount() {
    this.fetchCountries();
  }

  fetchCountries = async () => {
    this.setState({ isLoading: true });
    try {
      const response = await fetch(
        "https://countriesnow.space/api/v0.1/countries",
      );
      const data: IApiResponse = await response.json();

      if (!data.error) {
        this.setState({ allCountriesData: data.data });
      }
    } catch (error) {
      console.error("Ошибка загрузки стран:", error);
    } finally {
      this.setState({ isLoading: false });
    }
  };

  handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState({
      ...this.state,
      [name]: value,
      errors: { ...this.state.errors, [name]: "" },
    });
  };

  handleCountryChange = (e: SelectChangeEvent) => {
    const selectedCountry = e.target.value;

    const countryData = this.state.allCountriesData.find(
      (c) => c.country === selectedCountry,
    );

    this.setState({
      country: selectedCountry,
      city: "",
      availableCities: countryData ? countryData.cities : [],
      errors: { ...this.state.errors, country: "" },
    });
  };

  handleCityChange = (e: SelectChangeEvent) => {
    this.setState({
      city: e.target.value,
      errors: { ...this.state.errors, city: "" },
    });
  };

  handleCheckboxChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({
      hasPhone: e.target.checked,
      phone: "",
      errors: { ...this.state.errors, phone: "" },
    });
  };

  validate = (): boolean => {
    const { username, email, country, city, hasPhone, phone } = this.state;
    const newErrors: { [key: string]: string } = {};
    let isValid = true;

    if (!username.trim()) newErrors.username = "Введите имя";
    if (!email.trim()) newErrors.email = "Введите email";
    else if (!/\S+@\S+\.\S+/.test(email))
      newErrors.email = "Некорректный email";

    if (!country) newErrors.country = "Выберите страну";
    if (!city) newErrors.city = "Выберите город";

    if (hasPhone && !phone.trim()) {
      newErrors.phone = "Введите номер телефона";
    }

    if (Object.keys(newErrors).length > 0) {
      this.setState({ errors: newErrors });
      isValid = false;
    }

    return isValid;
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (this.validate()) {
      const { username, email, country, city, hasPhone, phone } = this.state;

      const result = {
        username,
        email,
        country,
        city,
        phone: hasPhone ? phone : null,
      };

      console.log("Форма успешно отправлена:", result);
      alert("Данные отправлены! Проверьте консоль.");
    }
  };

  render() {
    const {
      username,
      email,
      country,
      city,
      hasPhone,
      phone,
      allCountriesData,
      availableCities,
      isLoading,
      errors,
    } = this.state;

    return (
      <Container maxWidth="sm" sx={{ mt: 5 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom align="center">
            Регистрация
          </Typography>

          <Box
            component="form"
            onSubmit={this.handleSubmit}
            noValidate
            sx={{ mt: 2 }}
          >
            <TextField
              fullWidth
              label="Имя пользователя"
              name="username"
              value={username}
              onChange={this.handleInputChange}
              error={!!errors.username}
              helperText={errors.username}
              margin="normal"
            />

            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              value={email}
              onChange={this.handleInputChange}
              error={!!errors.email}
              helperText={errors.email}
              margin="normal"
            />

            <FormControl fullWidth margin="normal" error={!!errors.country}>
              <InputLabel id="country-label">Страна</InputLabel>
              <Select
                labelId="country-label"
                value={country}
                label="Страна"
                onChange={this.handleCountryChange}
                disabled={isLoading}
                startAdornment={
                  isLoading ? (
                    <CircularProgress size={20} sx={{ mr: 2 }} />
                  ) : null
                }
              >
                {allCountriesData.map((c) => (
                  <MenuItem key={c.country} value={c.country}>
                    {c.country}
                  </MenuItem>
                ))}
              </Select>
              {errors.country && (
                <FormHelperText>{errors.country}</FormHelperText>
              )}
            </FormControl>

            <FormControl
              fullWidth
              margin="normal"
              error={!!errors.city}
              disabled={!country}
            >
              <InputLabel id="city-label">Город</InputLabel>
              <Select
                labelId="city-label"
                value={city}
                label="Город"
                onChange={this.handleCityChange}
              >
                {availableCities.map((cityName) => (
                  <MenuItem key={cityName} value={cityName}>
                    {cityName}
                  </MenuItem>
                ))}
              </Select>
              {errors.city && <FormHelperText>{errors.city}</FormHelperText>}
            </FormControl>

            <FormControlLabel
              control={
                <Checkbox
                  checked={hasPhone}
                  onChange={this.handleCheckboxChange}
                  color="primary"
                />
              }
              label="Добавить номер телефона"
              sx={{ mt: 1 }}
            />

            {hasPhone && (
              <TextField
                fullWidth
                label="Телефон"
                name="phone"
                value={phone}
                onChange={this.handleInputChange}
                error={!!errors.phone}
                helperText={errors.phone}
                margin="normal"
              />
            )}

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              sx={{ mt: 3, mb: 2 }}
            >
              Отправить
            </Button>
          </Box>
        </Paper>
      </Container>
    );
  }
}
