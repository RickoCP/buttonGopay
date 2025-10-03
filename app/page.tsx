'use client'

import { useState } from 'react'

export default function Home() {
  const [isLoading, setIsLoading] = useState(false)

  const gopayUrl = "gojek://gopay/merchanttransfer?tref=A12025100307173289nyB8qqbCID&amount=12000&activity=GP%3ARR&callback_url=https%3A%2F%2Floan-miniapp.telkomsel.com%2Fsuccess%3Forder_id%3DLMAIP2025100302763GK9JU01736"

  const handleGoPayClick = () => {
    setIsLoading(true)
    
    // Try to open GoPay app
    window.location.href = gopayUrl
    
    // Reset loading state after a delay
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
        <div className="mb-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">GP</span>
            </div>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">GoPay Payment</h1>
          <p className="text-gray-600">Klik tombol di bawah untuk membuka GoPay</p>
        </div>

        <div className="space-y-4">
          <button
            onClick={handleGoPayClick}
            disabled={isLoading}
            className="gopay-button w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <div className="gopay-icon">
              GP
            </div>
            {isLoading ? 'Membuka GoPay...' : 'Buka GoPay'}
          </button>

          <div className="text-sm text-gray-500 mt-4">
            <p>Amount: Rp 12.000</p>
            <p>Transaction ID: A12025100307173289nyB8qqbCID</p>
          </div>
        </div>

        <div className="mt-8 text-xs text-gray-400">
          <p>Pastikan aplikasi GoPay sudah terinstall di perangkat Anda</p>
        </div>
      </div>
    </main>
  )
}
