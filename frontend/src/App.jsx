import { useState } from 'react'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {  Routes, Route } from "react-router-dom";
import './App.css'
import { AuthProvider } from './component/context/AuthContext'

import MainLayout from './component/layout/MainLayout';
import HomePage from './pages/HomePage'
import Market from './pages/Maket';

import Register from "./component/auth/Register"
import Login from "./component/auth/Login"
import ForgotPassword from "./component/auth/ForgotPassword"
import WatchList from './pages/WatchList';
import Portfolio from './pages/Portfolio';
import Wallet from './pages/Wallet';
import Profile from './pages/Profile';



export const backendUrl = import.meta.env.VITE_API_URL;
function App() {


  return (
    <>
    <AuthProvider>
    <Routes>
           
            <Route
              path="/"
              element={
                <MainLayout>
                  <HomePage />
                </MainLayout>
              }
            />
            <Route
              path="/market"
              element={
                <MainLayout>
                  <Market/>
                </MainLayout>
              }
            />
            <Route
              path="/watchlist"
              element={
                <MainLayout>
                  <WatchList/>
                </MainLayout>
              }
            />
             <Route
              path="/portfolio"
              element={
                <MainLayout>
                  <Portfolio/>
                </MainLayout>
              }
            />
             <Route
              path="/wallet"
              element={
                <MainLayout>
                  <Wallet/>
                </MainLayout>
              }
            /> <Route
            path="/profile"
            element={
              <MainLayout>
                <Profile/>
              </MainLayout>
            }
          />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            </Routes>
<ToastContainer />
</AuthProvider>
    </>
  )
}

export default App
