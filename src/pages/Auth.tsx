/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Sparkles, AlertCircle, Eye, EyeOff, Smartphone, Mail, Chrome } from 'lucide-react';

export default function Auth() {
  const { login, register, currentUser, setCurrentPage } = useApp();

  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [loginMethod, setLoginMethod] = useState<'password' | 'otp'>('password');
  
  // General Form Inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // OTP Verification Simulation State
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpTimer, setOtpTimer] = useState(30);

  // Forgot Password Toggle
  const [forgotPasswordActive, setForgotPasswordActive] = useState(false);
  const [forgotSuccess, setForgotSuccess] = useState(false);

  // Redirect if logged in
  useEffect(() => {
    if (currentUser) {
      setCurrentPage('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentUser]);

  // OTP Countdown timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (otpSent && otpTimer > 0) {
      interval = setInterval(() => {
        setOtpTimer(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [otpSent, otpTimer]);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginMethod === 'otp' && !otpSent) {
      // Trigger OTP dispatch simulation
      setOtpSent(true);
      setOtpTimer(30);
      return;
    }

    if (loginMethod === 'otp' && otpSent) {
      if (otpCode.length !== 6) return; // simple verification check
    }

    const loginEmail = email || `${phone.replace(/\D/g, '') || 'murari'}@lumenpetals.com`;
    login(loginEmail, loginMethod);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    register(name, email, phone);
  };

  const handleGoogleSignIn = () => {
    login('murarivedullapalli@gmail.com', 'password');
  };

  const handleForgotPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setForgotSuccess(true);
    setTimeout(() => {
      setForgotSuccess(false);
      setForgotPasswordActive(false);
    }, 4000);
  };

  return (
    <div className="font-sans bg-[#FFF8E7]/40 dark:bg-slate-950/20 min-h-[75vh] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      
      <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-xl overflow-hidden p-6 sm:p-10 flex flex-col gap-6">
        
        {/* Upper Brand Info */}
        <div className="text-center flex flex-col items-center gap-2">
          <div className="w-11 h-11 flex items-center justify-center bg-[#1E293B] rounded-full border border-amber-400/30">
            <svg className="w-6.5 h-6.5 text-[#F4B400] filter drop-shadow-[0_0_6px_rgba(244,180,0,0.5)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2C8 6 4 10 4 14C4 18.4 7.6 22 12 22C16.4 22 20 18.4 20 14C20 10 16 6 12 2Z" fill="currentColor" fillOpacity="0.1" />
              <path d="M12 11V15M9.5 13H14.5" strokeLinecap="round" />
            </svg>
          </div>
          <h2 className="text-lg font-extrabold uppercase tracking-[0.1em] text-slate-900 dark:text-white mt-1">
            Lumen<span className="text-[#F4B400]">Petals</span>
          </h2>
          <p className="text-[10px] font-mono tracking-widest text-slate-400 -mt-1 font-semibold uppercase">Light of Life Concierge</p>
        </div>

        {forgotPasswordActive ? (
          /* FORGOT PASSWORD FORM CARD */
          <div className="flex flex-col gap-5 animate-in slide-in-from-right-5 duration-200">
            <div className="text-center">
              <h3 className="text-sm font-bold text-slate-850 dark:text-slate-100 uppercase tracking-wider">Reset Luxury Credentials</h3>
              <p className="text-xs text-slate-400 mt-1">Enter your account email to receive your password reset link.</p>
            </div>

            {forgotSuccess && (
              <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/35 p-3 rounded-xl flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Reset credentials link has been dispatched. Check your inbox.</span>
              </div>
            )}

            <form onSubmit={handleForgotPasswordSubmit} className="flex flex-col gap-4 text-xs">
              <div className="flex flex-col gap-1.5">
                <label className="text-slate-400 font-semibold uppercase text-[10px] font-mono">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-4 py-3 rounded-xl border border-transparent focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <button
                type="submit"
                className="bg-slate-900 hover:bg-slate-800 dark:bg-amber-500 dark:hover:bg-amber-600 text-white dark:text-slate-950 font-bold py-3.5 rounded-xl cursor-pointer shadow-md mt-2"
              >
                Send Reset Instructions
              </button>

              <button
                type="button"
                onClick={() => setForgotPasswordActive(false)}
                className="text-slate-400 hover:text-slate-600 text-xs font-semibold text-center hover:underline"
              >
                Back to Sign In
              </button>
            </form>
          </div>
        ) : (
          /* STANDARD LOGIN & REGISTRATION CARD */
          <div className="flex flex-col gap-6">
            
            {/* Top Navigation Tabs */}
            <div className="flex border-b border-gray-100 dark:border-slate-800 text-xs font-semibold uppercase tracking-wider">
              <button
                onClick={() => {
                  setActiveTab('login');
                  setOtpSent(false);
                }}
                className={`flex-1 text-center py-3 border-b-2 cursor-pointer transition-all ${
                  activeTab === 'login' 
                    ? 'border-amber-500 text-slate-900 dark:text-white font-extrabold' 
                    : 'border-transparent text-slate-400 hover:text-slate-600'
                }`}
              >
                Login
              </button>
              <button
                onClick={() => setActiveTab('register')}
                className={`flex-1 text-center py-3 border-b-2 cursor-pointer transition-all ${
                  activeTab === 'register' 
                    ? 'border-amber-500 text-slate-900 dark:text-white font-extrabold' 
                    : 'border-transparent text-slate-400 hover:text-slate-600'
                }`}
              >
                Register
              </button>
            </div>

            {/* A. LOGIN SECTION */}
            {activeTab === 'login' ? (
              <div className="flex flex-col gap-5 animate-in fade-in-50 duration-200">
                
                {/* Method selector Password vs OTP */}
                <div className="flex justify-center gap-4 bg-slate-50 dark:bg-slate-850 p-1.5 rounded-xl text-[11px] font-semibold text-slate-600 dark:text-slate-350">
                  <button
                    onClick={() => {
                      setLoginMethod('password');
                      setOtpSent(false);
                    }}
                    className={`flex-1 py-1.5 rounded-lg flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                      loginMethod === 'password' ? 'bg-white dark:bg-slate-800 shadow-sm text-slate-800 dark:text-white font-bold' : ''
                    }`}
                  >
                    <Mail className="w-3.5 h-3.5" /> Password Sign In
                  </button>
                  <button
                    onClick={() => setLoginMethod('otp')}
                    className={`flex-1 py-1.5 rounded-lg flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                      loginMethod === 'otp' ? 'bg-white dark:bg-slate-800 shadow-sm text-slate-800 dark:text-white font-bold' : ''
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" /> Mobile OTP
                  </button>
                </div>

                <form onSubmit={handleLoginSubmit} className="flex flex-col gap-4 text-xs">
                  {loginMethod === 'password' ? (
                    /* Password Sign In Layout */
                    <>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-slate-400 font-semibold uppercase text-[10px] font-mono">Email Address</label>
                        <input
                          type="email"
                          required
                          placeholder="murarivedullapalli@gmail.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-4 py-3 rounded-xl border border-transparent focus:outline-none focus:ring-1 focus:ring-amber-500"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <div className="flex justify-between items-center">
                          <label className="text-slate-400 font-semibold uppercase text-[10px] font-mono">Password</label>
                          <button
                            type="button"
                            onClick={() => setForgotPasswordActive(true)}
                            className="text-amber-500 hover:underline text-[10px]"
                          >
                            Forgot Password?
                          </button>
                        </div>
                        <div className="relative">
                          <input
                            type={showPassword ? 'text' : 'password'}
                            required
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white pl-4 pr-10 py-3 rounded-xl border border-transparent focus:outline-none focus:ring-1 focus:ring-amber-500"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                          >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                    </>
                  ) : (
                    /* Mobile OTP layout */
                    <>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-slate-400 font-semibold uppercase text-[10px] font-mono">Mobile Number</label>
                        <input
                          type="tel"
                          required
                          placeholder="+1 (555) 789-1234"
                          disabled={otpSent}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-4 py-3 rounded-xl border border-transparent focus:outline-none focus:ring-1 focus:ring-amber-500 disabled:opacity-50"
                        />
                      </div>

                      {otpSent && (
                        <div className="flex flex-col gap-2.5 bg-amber-500/5 p-4 rounded-2xl border border-amber-400/20 animate-in slide-in-from-top-3 duration-200">
                          <div className="flex justify-between items-center text-[10px] font-mono text-[#F4B400] font-bold">
                            <span>SMS OTP DISPATCHED</span>
                            {otpTimer > 0 ? (
                              <span>Resend in {otpTimer}s</span>
                            ) : (
                              <button type="button" onClick={() => { setOtpTimer(30); }} className="hover:underline">Resend Code</button>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-400">A security verification code was simulated and dispatched. Enter code to log in.</p>
                          <input
                            type="text"
                            required
                            maxLength={6}
                            placeholder="Enter 6-digit Code (e.g. 123456)"
                            value={otpCode}
                            onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                            className="bg-white dark:bg-slate-800 text-center font-mono tracking-[0.6em] text-sm font-extrabold px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 focus:outline-none focus:ring-1 focus:ring-amber-500"
                          />
                        </div>
                      )}
                    </>
                  )}

                  {/* Remember me box */}
                  <div className="flex items-center gap-2 mt-1">
                    <input
                      type="checkbox"
                      id="remember-me"
                      checked={rememberMe}
                      onChange={() => setRememberMe(!rememberMe)}
                      className="w-3.5 h-3.5 rounded border-gray-350 accent-amber-500 cursor-pointer"
                    />
                    <label htmlFor="remember-me" className="text-slate-400 select-none cursor-pointer">Remember my login credentials</label>
                  </div>

                  <button
                    type="submit"
                    className="bg-[#1E293B] hover:bg-slate-800 dark:bg-amber-500 dark:hover:bg-amber-600 text-white dark:text-slate-950 font-bold py-3.5 rounded-xl cursor-pointer shadow-md mt-2 uppercase tracking-wide"
                  >
                    {loginMethod === 'otp' && !otpSent ? 'Send OTP Verification' : 'Confirm Sign In'}
                  </button>

                </form>

                {/* Third-party Google Login Split */}
                <div className="relative my-2">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-150 dark:border-slate-800"></div></div>
                  <div className="relative flex justify-center text-[10px] uppercase font-mono tracking-widest text-slate-400"><span className="bg-white dark:bg-slate-900 px-3 font-semibold">Or Connect Via</span></div>
                </div>

                <button
                  onClick={handleGoogleSignIn}
                  className="w-full border border-gray-200 dark:border-slate-700 bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700/60 text-slate-700 dark:text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer text-xs"
                >
                  <Chrome className="w-4 h-4 text-red-500" /> Continue with Google Secure Account
                </button>

              </div>
            ) : (
              /* B. REGISTRATION SECTION */
              <form onSubmit={handleRegisterSubmit} className="flex flex-col gap-4 text-xs animate-in fade-in-50 duration-200">
                
                <div className="flex flex-col gap-1.5">
                  <label className="text-slate-400 font-semibold uppercase text-[10px] font-mono">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alistair Thorne"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-4 py-3 rounded-xl border border-transparent focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-slate-400 font-semibold uppercase text-[10px] font-mono">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-4 py-3 rounded-xl border border-transparent focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-slate-400 font-semibold uppercase text-[10px] font-mono">Mobile Number</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-4 py-3 rounded-xl border border-transparent focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div className="flex items-start gap-2.5 mt-1">
                  <input
                    type="checkbox"
                    id="terms"
                    required
                    className="w-3.5 h-3.5 rounded border-gray-350 accent-amber-500 cursor-pointer mt-0.5"
                  />
                  <label htmlFor="terms" className="text-slate-400 leading-normal select-none cursor-pointer">
                    I accept the LumenPetals terms of service and white-glove privacy protocols.
                  </label>
                </div>

                <button
                  type="submit"
                  className="bg-[#1E293B] hover:bg-slate-800 dark:bg-amber-500 dark:hover:bg-amber-600 text-white dark:text-slate-950 font-bold py-3.5 rounded-xl cursor-pointer shadow-md mt-2 uppercase tracking-wide"
                >
                  Create My Luxury Account
                </button>

              </form>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
