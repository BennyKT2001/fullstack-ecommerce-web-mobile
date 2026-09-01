import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AiFillCloseCircle } from "react-icons/ai";
import { BsArrowLeft } from "react-icons/bs";

const SellerChat = () => {

    const[ Show, setShow ] = useState(false);

    return (
        <div className='p-8 space-y-8 bg-gray-150 min-h-screen'>
            {/* <!-- Chat Workspace --> */}
            <div className="relative flex flex-col md:flex-row gap-6 h-[calc(100vh-4rem)]">
                {/* <!-- Left Pane: Conversations List --> */}
                <div className={` absolute md:static top-0 left-0 w-full md:w-1/3 bg-surface-container-low rounded-xl flex flex-col h-full overflow-hidden shadow-[0_12px_40px_rgba(27,27,33,0.06)] ${Show ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:left-0 transition-transform duration-300 ease-in-out z-20 `}>
                    <div className="p-6 pb-4 flex items-center justify-between">
                        <h2 className="font-headline text-xl font-bold text-on-surface tracking-tight">Sellers' Messages</h2>
                        <button onClick={() => setShow(false)} className="flex cursor-pointer items-center gap-1 font-body text-md text-on-surface-variant md:hidden" title="Close" >
                            <AiFillCloseCircle />
                            <span>Close</span>
                        </button>
                    </div>
                    <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-2">
                        {/* <!-- Active Conversation --> */}
                        <div onClick={() => setShow(true)} className="bg-surface-container-highest rounded-xl p-4 flex items-start space-x-4 cursor-pointer relative group transition-colors">
                            <div className="relative">
                                <img className="w-12 h-12 rounded-full object-cover" data-alt="A portrait of a young male seller with short curly hair, wearing a casual denim jacket, looking confident. Bright, modern lighting against a soft pastel background, matching a clean tech-dashboard aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAg12Bv0JAA2rWoVbrDEUw24KxwkgKgBtNs2Bhx0XnoWPrO4fpuT48DGYr2DTos8QseUQbCw8ZWj0Wm6T9MUqLpvgp4obGzddmiyHaQFAEibGMDQKmcScKwqHe2LD9GjTUAd9Fd0N50IFHw1v2v9CKyaB9hvQzykInw6ha-AMtxp5wPXKPiSbiWqJ5M4fu2siGgvQg3gl699SpISInQ2-rInn8AOvjIOQw6g4t9Nk2B3SjG8e6lJZbG-Q"/>
                                <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#4ade80] rounded-full border-2 border-surface-container-highest"></div>
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-headline font-bold text-sm text-on-surface truncate">Eleanor Vance</h3>
                                    <span className="font-body text-xs text-on-surface-variant">10:42 AM</span>
                                </div>
                                <p className="font-body text-sm text-primary font-medium truncate">
                                    I'll check the inventory and get back to you.
                                </p>
                            </div>
                        </div>
                        {/* <!-- Inactive Conversation 1 --> */}
                        <div className="bg-transparent hover:bg-surface-container-highest/50 rounded-xl p-4 flex items-start space-x-4 cursor-pointer relative group transition-colors">
                            <div className="relative">
                                <img className="w-12 h-12 rounded-full object-cover" data-alt="A professional portrait of a middle-aged male seller with glasses, wearing a sharp grey sweater. Soft natural lighting creates a calm, trustworthy mood. Background is a neutral, out-of-focus studio wall." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvj0nprMM8PHAtOsZezBFjkBrGXdT8oeFvo1cyVcuvQJ_q7D6UvHP8isa3GvH8n5omkVNmCMYx0qdKYE7lL3H9tASbtjsCS7dlAij_USV2a9uozVQBjfw5jlJsFrTKtHODwrOPVyqHf-T8kMX1pQSm7cu3UcogUlTB7jVrn_o2W-F93ELEsn0aHKkpBnhv21uMQgC8ZxkMDi6ueJAMnGALtL_T8F9_HktEpj1K0oj_oMNXdysGvEzaGA"/>
                                <div className="absolute bottom-0 right-0 w-3 h-3 bg-outline-variant rounded-full border-2 border-surface-container-low group-hover:border-surface-container-highest/50 transition-colors"></div>
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-headline font-semibold text-sm text-on-surface truncate">Marcus Chen</h3>
                                    <span className="font-body text-xs text-on-surface-variant">Yesterday</span>
                                </div>
                                    <p className="font-body text-sm text-on-surface-variant truncate">
                                        The recent payout looks incorrect.
                                    </p>
                            </div>
                        </div>
                        {/* <!-- Inactive Conversation 2 --> */}
                        <div className="bg-transparent hover:bg-surface-container-highest/50 rounded-xl p-4 flex items-start space-x-4 cursor-pointer relative group transition-colors">
                            <div className="relative">
                                <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container font-headline font-bold">
                                    SA
                                </div>
                                <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#4ade80] rounded-full border-2 border-surface-container-low group-hover:border-surface-container-highest/50 transition-colors"></div>
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-baseline mb-1">
                                <h3 className="font-headline font-semibold text-sm text-on-surface truncate">Sarah's Art Supples</h3>
                                <span className="font-body text-xs text-on-surface-variant">Tuesday</span>
                                </div>
                                <p className="font-body text-sm text-on-surface-variant truncate">
                                    Thanks for resolving the shipping issue!
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* <!-- Right Pane: Active Chat Window --> */}
                <div className="w-full md:flex-1 min-w-0 bg-surface-container-lowest rounded-xl flex flex-col h-full overflow-hidden shadow-[0_12px_40px_rgba(27,27,33,0.06)]">
                    {/* <!-- Chat Header --> */}
                    <div className="p-6 bg-surface-container-lowest flex justify-between items-center z-10">
                        <div className="flex items-center space-x-4">
                            <img className="w-10 h-10 rounded-full object-cover" alt="Eleanor Vance" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8VBFn8V6nlfd0Vq1mmkDgAjvsAJho6CpAWJbSe4YBNyimBxOpl2r_4aSDUC591bNS5P2XWd6gd5JCdbe8DBXOo5LHOmGOFiZFMmzGbp-HiE8OLWUXpYFLyyN0bIXIoVX48zKClQ88Gu387uGfzxlbTOTftaPLOivz8nlYkEUFGuJe6Tefe1kbCDFq6aZwpYBpOA2EhNOrY3Vk1D9b78R1z6ZRxDyumnTgVZKYpQcmFMN7Jb0JFo45PQ"/>
                            <div>
                                <h2 className="font-headline text-lg font-bold text-on-surface">Eleanor Vance</h2>
                                <div className="flex items-center space-x-1.5">
                                    <div className="w-2 h-2 bg-[#4ade80] rounded-full"></div>
                                    <span className="font-body text-xs text-on-surface-variant">Online</span>
                                </div>
                            </div>
                        </div>
                        <Link to="" className="bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-headline text-sm font-bold py-2 px-4 rounded-lg transition-colors">
                            View Profile
                        </Link>
                    </div>
                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-surface">
                        {/* Timestamp Divider */}
                        <div className="flex justify-center">
                            <span className="bg-surface-container-high text-on-surface-variant font-body text-xs px-3 py-1 rounded-full">Today, 9:30 AM</span>
                        </div>
                        {/* Incoming Message (Seller) */}
                        <div className="flex items-end gap-3 max-w-[80%]">
                            <img className="w-8 h-8 rounded-full object-cover flex-shrink-0" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8VBFn8V6nlfd0Vq1mmkDgAjvsAJho6CpAWJbSe4YBNyimBxOpl2r_4aSDUC591bNS5P2XWd6gd5JCdbe8DBXOo5LHOmGOFiZFMmzGbp-HiE8OLWUXpYFLyyN0bIXIoVX48zKClQ88Gu387uGfzxlbTOTftaPLOivz8nlYkEUFGuJe6Tefe1kbCDFq6aZwpYBpOA2EhNOrY3Vk1D9b78R1z6ZRxDyumnTgVZKYpQcmFMN7Jb0JFo45PQ" alt="Eleanor Vance"/>

                            <div className="bg-surface-container-lowest border border-outline-variant/15 p-4 rounded-xl rounded-bl-sm shadow-[0_4px_12px_rgba(27,27,33,0.02)]">
                                <p className="font-body text-sm text-on-surface leading-relaxed">
                                    Hi there, I'm having trouble updating my inventory bulk file.
                                    It keeps giving me an error on line 45.
                                </p>
                            </div>
                        </div>

                        {/* Outgoing Message (Admin) */}
                        <div className="flex items-end justify-end gap-3 max-w-[80%] ml-auto">
                            <div className="bg-gradient-to-br from-primary to-primary-container p-4 rounded-xl rounded-br-sm text-on-primary">
                                <p className="font-body text-sm leading-relaxed">
                                    Hello Eleanor, I can help with that. Usually, line errors in
                                    the bulk upload are due to formatting in the price column.
                                    Could you check if there are any special characters in line 45?
                                </p>
                            </div>
                        </div>

                        {/* Incoming Message (Seller) */}
                        <div className="flex items-end gap-3 max-w-[80%]">
                            <img className="w-8 h-8 rounded-full object-cover flex-shrink-0" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8VBFn8V6nlfd0Vq1mmkDgAjvsAJho6CpAWJbSe4YBNyimBxOpl2r_4aSDUC591bNS5P2XWd6gd5JCdbe8DBXOo5LHOmGOFiZFMmzGbp-HiE8OLWUXpYFLyyN0bIXIoVX48zKClQ88Gu387uGfzxlbTOTftaPLOivz8nlYkEUFGuJe6Tefe1kbCDFq6aZwpYBpOA2EhNOrY3Vk1D9b78R1z6ZRxDyumnTgVZKYpQcmFMN7Jb0JFo45PQ" alt="Eleanor Vance"/>

                            <div className="bg-surface-container-lowest border border-outline-variant/15 p-4 rounded-xl rounded-bl-sm shadow-[0_4px_12px_rgba(27,27,33,0.02)]">
                                <p className="font-body text-sm text-on-surface leading-relaxed">
                                    Ah, I see a comma in the price field. Let me remove that.
                                    I'll check the inventory and get back to you.
                                </p>
                            </div>
                        </div>
                        {/* <!-- Input Area --> */}
                        <div className="p-4 bg-surface-container-lowest z-10">
                            <div className="flex items-center space-x-3 bg-surface-container-low p-2 rounded-xl focus-within:bg-surface-container-lowest focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                                <button className="p-2 text-on-surface-variant hover:text-primary transition-colors rounded-lg hover:bg-surface-container-high">
                                    <span className="material-symbols-outlined">attach_file</span>
                                </button>
                                    <input className="flex-1 bg-transparent border-none focus:ring-0 font-body text-sm text-on-surface placeholder-on-surface-variant outline-none" placeholder="Type a message..." type="text"/>
                                <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary p-2 px-4 rounded-lg flex items-center space-x-2 font-headline font-bold text-sm active:scale-95 transition-transform shadow-[0_4px_12px_rgba(27,47,149,0.2)]">
                                    <span>Send</span>
                                    <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>send</span>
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