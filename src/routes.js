import React from "react";
import { Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Settings from "./pages/settings";
import Count from "./pages/Count";
import NotFound from "./pages/NotFound";
import EmailVerification from "./pages/Others/email-verfication";

export default (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/register" element={<Count />} />
    <Route path="/home" element={<Home />} />
    <Route path="/settings" element={<Settings />} />
    <Route path="/email-verification/:emailId/:code" element={<EmailVerification />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);