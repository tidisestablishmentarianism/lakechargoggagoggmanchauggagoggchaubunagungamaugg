'use client';

import { useState, useEffect } from 'react';
import Header from '../components/Header';
import { useRouter } from 'next/navigation';

type UserData = {
  id: number;
  name: string;
};

export default function User() {
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => {
        if (res.ok) {
          return res.json();
        }
        throw new Error('Not authenticated');
      })
      .then((data) => {
        setUser(data.user);
        setLoading(false);
      })
      .catch(() => {
        router.push('/login');
      });
  }, [router]);

  if (loading) {
    return (
      <div className="w-full min-h-screen bg-red-100 pb-12">
        <Header />
        <div className="px-20 pt-10">
          <p className="text-gray-700">Loading account details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-red-100 pb-12">
      <Header />
      <div className="px-20 pt-10 max-w-2xl">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h1 className="text-2xl font-bold mb-4">Account Profile</h1>
          <div className="space-y-3">
            <div>
              <span className="text-gray-500 text-sm">User ID:</span>
              <p className="font-medium text-lg">{user?.id}</p>
            </div>
            <div>
              <span className="text-gray-500 text-sm">Username:</span>
              <p className="font-medium text-lg">{user?.name}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
