import React, { useState } from 'react';
import { Card, CardBody, CardHeader } from '../ui/Card';

export const AuthTemplatesPage: React.FC = () => {
  return (
    <div className="space-y-8">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Auth Templates
        </h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Template pages for authentication: signin, signup, forgot password, and 404 error.
        </p>
      </header>

      {/* Sign In Template */}
      <section>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Sign In Page</h2>
        <Card>
          <CardBody>
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4 py-12 sm:px-6 lg:px-8">
              <div className="w-full max-w-md space-y-8">
                <div className="text-center">
                  <div className="mx-auto h-12 w-12 rounded-full bg-primary-500 flex items-center justify-center">
                    <span className="text-xl font-bold text-white">F</span>
                  </div>
                  <h2 className="mt-6 text-3xl font-bold text-gray-900 dark:text-white">
                    Sign in to Filament
                  </h2>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    Enter your credentials to access your account
                  </p>
                </div>

                <Card>
                  <CardBody>
                    <form className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          Email address
                        </label>
                        <input
                          type="email"
                          className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                          placeholder="Enter your email"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          Password
                        </label>
                        <input
                          type="password"
                          className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                          placeholder="Enter your password"
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <input
                            id="remember"
                            type="checkbox"
                            className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700"
                          />
                          <label htmlFor="remember" className="ml-2 block text-sm text-gray-900 dark:text-gray-300">
                            Remember me
                          </label>
                        </div>

                        <a
                          href="#"
                          className="text-sm text-primary-600 hover:text-primary-500 dark:text-primary-500 dark:hover:text-primary-400"
                        >
                          Forgot your password?
                        </a>
                      </div>

                      <button
                        type="submit"
                        className="w-full rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-primary-500 dark:hover:bg-primary-400"
                      >
                        Sign in
                      </button>
                    </form>

                    <div className="mt-6 text-center">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Don't have an account?{' '}
                        <a
                          href="#"
                          className="text-primary-600 hover:text-primary-500 dark:text-primary-500 dark:hover:text-primary-400"
                        >
                          Sign up
                        </a>
                      </p>
                    </div>
                  </CardBody>
                </Card>
              </div>
            </div>
          </CardBody>
        </Card>
      </section>

      {/* Sign Up Template */}
      <section>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Sign Up Page</h2>
        <Card>
          <CardBody>
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4 py-12 sm:px-6 lg:px-8">
              <div className="w-full max-w-md space-y-8">
                <div className="text-center">
                  <div className="mx-auto h-12 w-12 rounded-full bg-primary-500 flex items-center justify-center">
                    <span className="text-xl font-bold text-white">F</span>
                  </div>
                  <h2 className="mt-6 text-3xl font-bold text-gray-900 dark:text-white">
                    Create your account
                  </h2>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    Join Filament and start managing your application
                  </p>
                </div>

                <Card>
                  <CardBody>
                    <form className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          Full name
                        </label>
                        <input
                          type="text"
                          className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                          placeholder="Enter your full name"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          Email address
                        </label>
                        <input
                          type="email"
                          className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                          placeholder="Enter your email"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          Password
                        </label>
                        <input
                          type="password"
                          className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                          placeholder="Create a password"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          Confirm Password
                        </label>
                        <input
                          type="password"
                          className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                          placeholder="Confirm your password"
                        />
                      </div>

                      <div className="flex items-center">
                        <input
                          id="agree"
                          type="checkbox"
                          className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700"
                        />
                        <label htmlFor="agree" className="ml-2 block text-sm text-gray-900 dark:text-gray-300">
                          I agree to the Terms and Conditions
                        </label>
                      </div>

                      <button
                        type="submit"
                        className="w-full rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-primary-500 dark:hover:bg-primary-400"
                      >
                        Create account
                      </button>
                    </form>

                    <div className="mt-6 text-center">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Already have an account?{' '}
                        <a
                          href="#"
                          className="text-primary-600 hover:text-primary-500 dark:text-primary-500 dark:hover:text-primary-400"
                        >
                          Sign in
                        </a>
                      </p>
                    </div>
                  </CardBody>
                </Card>
              </div>
            </div>
          </CardBody>
        </Card>
      </section>

      {/* Forgot Password Template */}
      <section>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Forgot Password Page</h2>
        <Card>
          <CardBody>
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4 py-12 sm:px-6 lg:px-8">
              <div className="w-full max-w-md space-y-8">
                <div className="text-center">
                  <div className="mx-auto h-12 w-12 rounded-full bg-primary-500 flex items-center justify-center">
                    <span className="text-xl font-bold text-white">F</span>
                  </div>
                  <h2 className="mt-6 text-3xl font-bold text-gray-900 dark:text-white">
                    Reset your password
                  </h2>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    Enter your email address and we'll send you a link to reset your password
                  </p>
                </div>

                <Card>
                  <CardBody>
                    <form className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          Email address
                        </label>
                        <input
                          type="email"
                          className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                          placeholder="Enter your email"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-primary-500 dark:hover:bg-primary-400"
                      >
                        Send reset link
                      </button>
                    </form>

                    <div className="mt-6 text-center">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Remember your password?{' '}
                        <a
                          href="#"
                          className="text-primary-600 hover:text-primary-500 dark:text-primary-500 dark:hover:text-primary-400"
                        >
                          Sign in
                        </a>
                      </p>
                    </div>
                  </CardBody>
                </Card>
              </div>
            </div>
          </CardBody>
        </Card>
      </section>

      {/* 404 Error Template */}
      <section>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">404 Error Page</h2>
        <Card>
          <CardBody>
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4 py-12 sm:px-6 lg:px-8">
              <div className="w-full max-w-md space-y-8 text-center">
                <div className="mx-auto h-24 w-24 rounded-full bg-primary-100 flex items-center justify-center dark:bg-primary-900">
                  <span className="text-4xl font-bold text-primary-600 dark:text-primary-400">404</span>
                </div>

                <div>
                  <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                    Page not found
                  </h1>
                  <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
                    Sorry, we couldn't find the page you're looking for.
                  </p>
                </div>

                <Card>
                  <CardBody>
                    <div className="space-y-4">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                      </p>

                      <div className="flex flex-col space-y-3 sm:flex-row sm:space-y-0 sm:space-x-3 sm:justify-center">
                        <button className="inline-flex items-center justify-center rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-primary-500 dark:hover:bg-primary-400">
                          Go to Dashboard
                        </button>

                        <button className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-gray-900 ring-1 ring-gray-300 hover:bg-gray-50 transition-colors dark:bg-gray-800 dark:text-gray-100 dark:ring-gray-600 dark:hover:bg-gray-700">
                          Go Back
                        </button>
                      </div>
                    </div>

                    <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        If you believe this is an error, please{' '}
                        <a href="#" className="text-primary-600 hover:text-primary-500 dark:text-primary-500 dark:hover:text-primary-400">
                          contact support
                        </a>
                        .
                      </p>
                    </div>
                  </CardBody>
                </Card>
              </div>
            </div>
          </CardBody>
        </Card>
      </section>
    </div>
  );
};