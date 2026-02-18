import { useState } from "react";
import type { FormEvent } from "react";
import { useMutation } from "@apollo/client/react";
import { Link as RouterLink, Navigate, useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Container,
  Link,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { REGISTER_MUTATION } from "../lib/graphql";
import { useAuth } from "../context/AuthContext";
import type { RegisterResponse } from "../types/registr";



export function SignUp() {
  const { token, setToken } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [register, { loading }] = useMutation<RegisterResponse>(REGISTER_MUTATION);

  if (token) {
    return <Navigate to="/team" replace />;
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    try {
      const { data } = await register({ variables: { email, password } });
      if (!data?.register.ok || !data.register.token) {
        setError(data?.register.message ?? "Registration failed.");
        return;
      }
      setToken(data.register.token);
      navigate("/team");
    } catch {
      setError("Registration failed. Please try again.");
    }
  };

  return (
    <Container maxWidth="sm" sx={{ display: "flex", minHeight: "100vh", alignItems: "center" }}>
      <Paper elevation={6} sx={{ p: 4, width: "100%" }}>
        <Box sx={{ textAlign: "center", mb: 3 }}>
          <Typography variant="h4" fontWeight={600}>
            ⚽ Soccer Manager
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Enter your credentials to create your account
          </Typography>
        </Box>
        <Box component="form" onSubmit={onSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField
            label="Email Address"
            type="email"
            placeholder="Enter your email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <TextField
            label="Password"
            type="password"
            placeholder="Enter your password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          {error ? (
            <Typography color="error" variant="body2" role="alert">
              {error}
            </Typography>
          ) : null}
          <Button type="submit" variant="contained" disabled={loading} size="large">
            {loading ? "Signing Up..." : "Sign Up"}
          </Button>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center", mt: 3 }}>
          Already have an account?{" "}
          <Link component={RouterLink} to="/sign-in" underline="hover">
            Sign in
          </Link>
        </Typography>
      </Paper>
    </Container>
  );
}
