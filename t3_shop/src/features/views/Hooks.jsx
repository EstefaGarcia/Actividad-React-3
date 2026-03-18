import React from "react";
import { Box, Typography, Grid, Card, CardContent } from "@mui/material";

/* Importamos los ejemplos */

import CounterExample from "../layout/hooks/CounterExample"
import ColorExample from "../layout/hooks/ColorExample";
import ClockExample from "../layout/hooks/ClockExample";
import UserPersistExample from "../layout/hooks/UserPersistExample";

import ToggleExample from "../layout/hooks/ToggleExample";
import InputExample from "../layout/hooks/InputExample";
import WindowWidthExample from "../layout/hooks/WindowWidthExample";
import FetchExample from "../layout/hooks/FetchExample";
import { UseOnlineStatus } from "../layout/hooks/UseOnlineStatus";

export const Hooks = () => {
  return (
    <Box sx={{ p: 4, background: "#fff5f7", minHeight: "100vh" }}>
      
      {/* Título */}
      <Typography
        variant="h4"
        sx={{
          mb: 5,
          fontWeight: "bold",
          color: "#d81b60",
          textAlign: "center"
        }}
      >
        💄 Funcionalidades Interactivas de la Tienda
      </Typography>

      {/* GRID DE CARDS */}

      <Grid container spacing={4}>

        {[ 
          <CounterExample />,
          <ColorExample />,
          <ClockExample />,
          <UserPersistExample />,
          <ToggleExample />,
          <InputExample />,
          <WindowWidthExample />,
          <FetchExample />,
          <UseOnlineStatus />
        ].map((Component, index) => (

          <Grid item xs={12} md={6} lg={4} key={index}>
            <Card
              sx={{
                p: 2,
                borderRadius: 4,
                backgroundColor: "#ffffff",
                transition: "0.3s",
                border: "1px solid #f8bbd0",
                "&:hover": {
                  transform: "scale(1.04)",
                  boxShadow: "0 10px 25px rgba(216,27,96,0.3)"
                }
              }}
            >
              <CardContent>
                {Component}
              </CardContent>
            </Card>
          </Grid>

        ))}

      </Grid>

    </Box>
  );
};

export default Hooks;