import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AiFillCloseCircle } from 'react-icons/ai';
import { BsArrowLeft } from 'react-icons/bs';

const SellerChat = () => {
  const [show, setShow] = useState(false);
  const sellerID = '12345'; // Replace with actual seller ID

  return (
    <div className="bg-gray-150 min-h-screen">
      {/* Chat Workspace */}
      <div className="relative h-screen md:h-[calc(100vh-2rem)] p-3 sm:p-4 md:p-6 lg:p-8">
        <div className="relative flex h-full w-full overflow-hidden rounded-xl">

          {/* LEFT PANE — CONVERSATIONS */}
          <div
            className={`absolute inset-y-0 left-0 z-30 w-full md:relative md:z-0 md:w-1/3 bg-surface-container-low flex flex-col overflow-hidden shadow-[0_12px_40px_rgba(27,27,33,0.06)] transition-transform duration-300 ease-in-out ${
              show
                ? 'translate-x-0'
                : '-translate-x-full md:translate-x-0'
            }`}
          >
            {/* Conversations Header */}
            <div className="p-4 sm:p-5 md:p-6 pb-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                {/* Mobile back button */}
                <button
                  type="button"
                  onClick={() => setShow(false)}
                  className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-colors"
                  aria-label="Back to chat"
                >
                  <BsArrowLeft className="text-lg" />
                </button>

                <h2 className="font-headline text-lg sm:text-xl font-bold text-on-surface tracking-tight">
                  Sellers' Messages
                </h2>
              </div>

              {/* Mobile close button */}
              {/* <button
                type="button"
                onClick={() => setShow(false)}
                className="md:hidden flex items-center gap-1.5 font-body text-sm text-on-surface-variant hover:text-primary transition-colors"
                title="Close conversations"
              >
                <AiFillCloseCircle className="text-lg" />
                <span>Close</span>
              </button> */}
            </div>

            {/* Conversations List */}
            <div className="flex-1 min-h-0 overflow-y-auto px-3 sm:px-4 pb-4 space-y-2">

              {/* ACTIVE CONVERSATION */}
              <button
                type="button"
                onClick={() => setShow(false)}
                className="w-full text-left bg-surface-container-highest rounded-xl p-4 flex items-start gap-4 cursor-pointer relative group transition-colors"
              >
                <div className="relative shrink-0">
                  <img
                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover"
                    alt="Eleanor Vance"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAg12Bv0JAA2rWoVbrDEUw24KxwkgKgBtNs2Bhx0XnoWPrO4fpuT48DGYr2DTos8QseUQbCw8ZWj0Wm6T9MUqLpvgp4obGzddmiyHaQFAEibGMDQKmcScKwqHe2LD9GjTUAd9Fd0N50IFHw1v2v9CKyaB9hvQzykInw6ha-AMtxp5wPXKPiSbiWqJ5M4fu2siGgvQg3gl699SpISInQ2-rInn8AOvjIOQw6g4t9Nk2B3SjG8e6lJZbG-Q"
                  />

                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#4ade80] rounded-full border-2 border-surface-container-highest" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline gap-2 mb-1">
                    <h3 className="font-headline font-bold text-sm text-on-surface truncate">
                      Eleanor Vance
                    </h3>

                    <span className="font-body text-xs text-on-surface-variant shrink-0">
                      10:42 AM
                    </span>
                  </div>

                  <p className="font-body text-sm text-primary font-medium truncate">
                    I'll check the inventory and get back to you.
                  </p>
                </div>
              </button>

              {/* INACTIVE CONVERSATION 1 */}
              <button
                type="button"
                onClick={() => setShow(false)}
                className="w-full text-left bg-transparent hover:bg-surface-container-highest/50 rounded-xl p-4 flex items-start gap-4 cursor-pointer relative group transition-colors"
              >
                <div className="relative shrink-0">
                  <img
                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover"
                    alt="Marcus Chen"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvj0nprMM8PHAtOsZezBFjkBrGXdT8oeFvo1cyVcuvQJ_q7D6UvHP8isa3GvH8n5omkVNmCMYx0qdKYE7lL3H9tASbtjsCS7dlAij_USV2a9uozVQBjfw5jlJsFrTKtHODwrOPVyqHf-T8kMX1pQSm7cu3UcogUlTB7jVrn_o2W-F93ELEsn0aHKkpBnhv21uMQgC8ZxkMDi6ueJAMnGALtL_T8F9_HktEpj1K0oj_oMNXdysGvEzaGA"
                  />

                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-outline-variant rounded-full border-2 border-surface-container-low group-hover:border-surface-container-highest/50 transition-colors" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline gap-2 mb-1">
                    <h3 className="font-headline font-semibold text-sm text-on-surface truncate">
                      Marcus Chen
                    </h3>

                    <span className="font-body text-xs text-on-surface-variant shrink-0">
                      Yesterday
                    </span>
                  </div>

                  <p className="font-body text-sm text-on-surface-variant truncate">
                    The recent payout looks incorrect.
                  </p>
                </div>
              </button>

              {/* INACTIVE CONVERSATION 2 */}
              <button
                type="button"
                onClick={() => setShow(false)}
                className="w-full text-left bg-transparent hover:bg-surface-container-highest/50 rounded-xl p-4 flex items-start gap-4 cursor-pointer relative group transition-colors"
              >
                <div className="relative shrink-0">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container font-headline font-bold">
                    SA
                  </div>

                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#4ade80] rounded-full border-2 border-surface-container-low group-hover:border-surface-container-highest/50 transition-colors" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline gap-2 mb-1">
                    <h3 className="font-headline font-semibold text-sm text-on-surface truncate">
                      Sarah's Art Supplies
                    </h3>

                    <span className="font-body text-xs text-on-surface-variant shrink-0">
                      Tuesday
                    </span>
                  </div>

                  <p className="font-body text-sm text-on-surface-variant truncate">
                    Thanks for resolving the shipping issue!
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* =====================================================
              RIGHT PANE — ACTIVE CHAT
          ====================================================== */}
          <div
            className={`absolute inset-0 z-20 md:relative md:z-0 w-full md:flex-1 min-w-0 bg-surface-container-lowest flex flex-col overflow-hidden shadow-[0_12px_40px_rgba(27,27,33,0.06)] transition-transform duration-300 ease-in-out ${
              show
                ? 'translate-x-full md:translate-x-0'
                : 'translate-x-0'
            }`}
          >
            {/* =================================================
                CHAT HEADER
            ================================================== */}
            <div className="p-4 sm:p-5 md:p-6 bg-surface-container-lowest flex items-center justify-between gap-3 z-10 shrink-0 border-b border-outline-variant/10">
              <div className="flex items-center gap-3 sm:gap-4 min-w-0">

                {/* Mobile conversation list button */}
                <button
                  type="button"
                  onClick={() => setShow(true)}
                  className="md:hidden w-9 h-9 shrink-0 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-colors"
                  aria-label="Open conversations"
                >
                  <span className="material-symbols-outlined">
                    menu
                  </span>
                </button>

                {/* Seller Avatar */}
                <img
                  className="w-9 h-9 sm:w-10 border-green-500 sm:h-10 rounded-full object-cover shrink-0"
                  alt="Eleanor Vance"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8VBFn8V6nlfd0Vq1mmkDgAjvsAJho6CpAWJbSe4YBNyimBxOpl2r_4aSDUC591bNS5P2XWd6gd5JCdbe8DBXOo5LHOmGOFiZFMmzGbp-HiE8OLWUXpYFLyyN0bIXIoVX48zKClQ88Gu387uGfzxlbTOTftaPLOivz8nlYkEUFGuJe6Tefe1kbCDFq6aZwpYBpOA2EhNOrY3Vk1D9b78R1z6ZRxDyumnTgVZKYpQcmFMN7Jb0JFo45PQ"
                />

                <div className="min-w-0">
                  <h2 className="font-headline text-base sm:text-lg font-bold text-on-surface truncate">
                    Eleanor Vance
                  </h2>

                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-[#4ade80] rounded-full shrink-0" />

                    <span className="font-body text-xs text-on-surface-variant">
                      Online
                    </span>
                  </div>
                </div>
              </div>

              <Link
                to=""
                className="hidden sm:inline-flex bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-headline text-sm font-bold py-2 px-4 rounded-lg transition-colors shrink-0"
              >
                View Profile
              </Link>
            </div>

            {/* =================================================
                MESSAGES AREA
            ================================================== */}
            <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-5 md:p-6 space-y-5 sm:space-y-6 bg-surface">

              {/* Timestamp */}
              <div className="flex justify-center">
                <span className="bg-surface-container-high text-on-surface-variant font-body text-xs px-3 py-1 rounded-full">
                  Today, 9:30 AM
                </span>
              </div>

              {/* Incoming Message */}
              <div className="flex items-end gap-2 sm:gap-3 max-w-[90%] sm:max-w-[80%]">
                <img
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover flex-shrink-0"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8VBFn8V6nlfd0Vq1mmkDgAjvsAJho6CpAWJbSe4YBNyimBxOpl2r_4aSDUC591bNS5P2XWd6gd5JCdbe8DBXOo5LHOmGOFiZFMmzGbp-HiE8OLWUXpYFLyyN0bIXIoVX48zKClQ88Gu387uGfzxlbTOTftaPLOivz8nlYkEUFGuJe6Tefe1kbCDFq6aZwpYBpOA2EhNOrY3Vk1D9b78R1z6ZRxDyumnTgVZKYpQcmFMN7Jb0JFo45PQ"
                  alt="Eleanor Vance"
                />

                <div className="bg-surface-container-lowest border border-outline-variant/15 p-3 sm:p-4 rounded-xl rounded-bl-sm shadow-[0_4px_12px_rgba(27,27,33,0.02)]">
                  <p className="font-body text-sm text-on-surface leading-relaxed">
                    Hi there, I'm having trouble updating my inventory bulk file. It keeps giving me an error on line 45.
                  </p>
                </div>
              </div>

              {/* Outgoing Message */}
              <div className="flex items-end justify-end gap-2 sm:gap-3 max-w-[90%] sm:max-w-[80%] ml-auto">
                <div className="bg-gradient-to-br from-primary to-primary-container p-3 sm:p-4 rounded-xl rounded-br-sm text-on-primary">
                  <p className="font-body text-sm leading-relaxed">
                    Hello Eleanor, I can help with that. Usually, line errors in the bulk upload are due to formatting in the price column. Could you check if there are any special characters in line 45?
                  </p>
                </div>
              </div>

              {/* Incoming Message */}
              <div className="flex items-end gap-2 sm:gap-3 max-w-[90%] sm:max-w-[80%]">
                <img
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover flex-shrink-0"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8VBFn8V6nlfd0Vq1mmkDgAjvsAJho6CpAWJbSe4YBNyimBxOpl2r_4aSDUC591bNS5P2XWd6gd5JCdbe8DBXOo5LHOmGOFiZFMmzGbp-HiE8OLWUXpYFLyyN0bIXIoVX48zKClQ88Gu387uGfzxlbTOTftaPLOivz8nlYkEUFGuJe6Tefe1kbCDFq6aZwpYBpOA2EhNOrY3Vk1D9b78R1z6ZRxDyumnTgVZKYpQcmFMN7Jb0JFo45PQ"
                  alt="Eleanor Vance"
                />

                <div className="bg-surface-container-lowest border border-outline-variant/15 p-3 sm:p-4 rounded-xl rounded-bl-sm shadow-[0_4px_12px_rgba(27,27,33,0.02)]">
                  <p className="font-body text-sm text-on-surface leading-relaxed">
                    Ah, I see a comma in the price field. Let me remove that. I'll check the inventory and get back to you.
                  </p>
                </div>
              </div>
            </div>

            {/* =================================================
                MESSAGE INPUT
            ================================================== */}
            <div className="p-3 sm:p-4 bg-surface-container-lowest z-10 shrink-0 border-t border-outline-variant/10">
              <div className="flex items-center gap-2 sm:gap-3 bg-surface-container-low p-2 rounded-xl focus-within:bg-surface-container-lowest focus-within:ring-2 focus-within:ring-primary/20 transition-all">

                <button
                  type="button"
                  className="p-2 text-on-surface-variant hover:text-primary transition-colors rounded-lg hover:bg-surface-container-high shrink-0"
                  aria-label="Attach file"
                >
                  <span className="material-symbols-outlined">
                    attach_file
                  </span>
                </button>

                <input
                  className="flex-1 min-w-0 bg-transparent border-none focus:ring-0 font-body text-sm text-on-surface placeholder-on-surface-variant outline-none"
                  placeholder="Type a message..."
                  type="text"
                />

                <button
                  type="button"
                  className="bg-gradient-to-br from-primary to-primary-container text-on-primary p-2 px-3 sm:px-4 rounded-lg flex items-center gap-2 font-headline font-bold text-sm active:scale-95 transition-transform shadow-[0_4px_12px_rgba(27,47,149,0.2)] shrink-0"
                >
                  <span className="hidden sm:inline">
                    Send
                  </span>

                  <span
                    className="material-symbols-outlined text-sm"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    send
                  </span>
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SellerChat;