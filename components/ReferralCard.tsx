
"use client";

import { useState } from "react";

export default function ReferralCard() {
  const [copied, setCopied] = useState(false);

  const referralCode = "HEIS2026";
  const referralLink = `https://geturs.earn/register?ref=${referralCode}`;

  const copyReferralLink = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-bold">Your Referral Link</h2>

      <p className="mt-1 text-sm text-gray-500">
        Invite people to geturs.earn using your personal link.
      </p>

      <div className="mt-5 rounded-xl bg-gray-50 p-4">
        <p className="mb-2 text-xs font-medium text-gray-500">
          YOUR REFERRAL CODE
        </p>

        <p className="text-xl font-bold tracking-wider">
          {referralCode}
        </p>
      </div>

      <div className="mt-4">
        <p className="mb-2 text-xs font-medium text-gray-500">
          YOUR REFERRAL LINK
        </p>

        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            readOnly
            value={referralLink}
            className="min-w-0 flex-1 rounded-lg border border-gray-200 bg-gray-50 px-3 py-3 text-sm outline-none"
          />

          <button
            onClick={copyReferralLink}
            className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            {copied ? "Copied!" : "Copy Link"}
          </button>
        </div>
      </div>

      <p className="mt-4 text-xs text-gray-400">
        Referral tracking will be connected to the backend.
      </p>
    </section>
  );
}
