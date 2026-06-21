import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Chip,
  Snackbar,
  Alert,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

export default function VendorPlans() {
  const [toast, setToast] = React.useState({
    open: false,
    message: "",
    severity: "info",
  });

  const plans = [
    {
      name: "Monthly",
      price: 99,
      duration: "per month",
      features: ["Seamless reminders", "Vendor dashboard", "Basic support"],
    },
    {
      name: "Half-Yearly",
      price: 499,
      duration: "every 6 months",
      features: [
        "Seamless reminders",
        "Advanced analytics",
        "Priority support",
      ],
    },
    {
      name: "Yearly",
      price: 999,
      duration: "per year",
      features: ["Seamless reminders", "Full analytics", "Premium support"],
      recommended: true,
    },
  ];

  const handlePay = async (plan) => {
    const res = await loadRazorpayScript();
    if (!res) {
      setToast({
        open: true,
        message: "Failed to load Razorpay SDK.",
        severity: "error",
      });
      return;
    }

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_test_xxxxxxxxxxxxxxx",
      amount: plan.price * 100,
      currency: "INR",
      name: "Remind Me",
      description: `${plan.name} Subscription`,
      handler: (response) => {
        setToast({
          open: true,
          message: `✅ Payment successful for ${plan.name}! Payment ID: ${response.razorpay_payment_id}`,
          severity: "success",
        });
      },
      prefill: {
        name: "Mallikarjun Shirwal",
        email: "shirwalmallu@gmail.com",
        contact: "12345678901",
      },
      notes: { plan: plan.name },
      theme: { color: "#4F46E5" },
    };

    const rzp = new window.Razorpay(options);
    rzp.on("payment.failed", (response) => {
      console.error("Payment failed", response.error);
      setToast({
        open: true,
        message: `❌ Payment failed: ${response.error.description}`,
        severity: "error",
      });
    });

    rzp.open();
  };

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (document.getElementById("razorpay-sdk")) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.id = "razorpay-sdk";
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleCloseToast = () => setToast({ ...toast, open: false });

  return (
    <Box
      sx={{
        py: 8,
        px: 3,
        background: "linear-gradient(135deg, #EEF2FF 0%, #F8FAFC 100%)",
      }}
    >
      <Typography
        variant="h4"
        align="center"
        sx={{ fontWeight: 700, mb: 5, color: "#1E293B" }}
      >
        Choose the <span style={{ color: "#9C664A" }}>Perfect Plan</span>
      </Typography>

      <Grid container spacing={4} justifyContent="center">
        {plans.map((plan, idx) => (
          <Grid item xs={12} sm={6} md={4} key={idx}>
            <Card
              sx={{
                borderRadius: 4,
                boxShadow: plan.recommended
                  ? "0px 8px 24px rgba(156,102,74,0.3)"
                  : "0px 4px 16px rgba(0,0,0,0.08)",
                border: plan.recommended
                  ? "2px solid #9C664A"
                  : "1px solid #E2E8F0",
                position: "relative",
                height: "100%",
                transition: "all 0.3s ease",
                "&:hover": { transform: "translateY(-6px)" },
              }}
            >
              {plan.recommended && (
                <Chip
                  label="Best Value"
                  color="primary"
                  sx={{
                    position: "absolute",
                    top: 12,
                    right: 12,
                    fontSize: 12,
                    fontWeight: "bold",
                    background: "linear-gradient(135deg, #9C664A, #9C664A)",
                    color: "#fff",
                  }}
                />
              )}
              <CardContent sx={{ textAlign: "center", p: 4 }}>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                  {plan.name}
                </Typography>
                <Typography
                  variant="h4"
                  sx={{ fontWeight: 800, color: "#9C664A", mb: 1 }}
                >
                  ₹{plan.price}
                  <Typography
                    component="span"
                    variant="body2"
                    sx={{ ml: 1, color: "text.secondary" }}
                  >
                    {plan.duration}
                  </Typography>
                </Typography>

                <Divider sx={{ my: 3 }} />

                <List dense>
                  {plan.features.map((f, i) => (
                    <ListItem key={i} sx={{ py: 0.6 }}>
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <CheckCircleIcon sx={{ color: "#9C664A" }} />
                      </ListItemIcon>
                      <ListItemText primary={f} />
                    </ListItem>
                  ))}
                </List>

                <Button
                  fullWidth
                  variant="contained"
                  sx={{
                    mt: 3,
                    py: 1.4,
                    borderRadius: 3,
                    fontWeight: 600,
                    background: "linear-gradient(135deg, #9C664A, #6366F1)",
                    "&:hover": {
                      background: "linear-gradient(135deg, #4338CA, #4F46E5)",
                    },
                  }}
                  onClick={() => handlePay(plan)}
                >
                  Subscribe Now
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Snackbar
        open={toast.open}
        autoHideDuration={5000}
        onClose={handleCloseToast}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseToast}
          severity={toast.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  )
};
