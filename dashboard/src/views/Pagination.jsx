import React from 'react';

// Pagination component to handle page navigation with buttons for previous, next, and specific page numbers.
const Pagination = ({ pageNumber, setPageNumber, totalItems, perPage, showItem }) => {
    let totalPages = Math.ceil(totalItems / perPage);
    let startPage = pageNumber
    let difPage = totalPages - pageNumber

    if (difPage < showItem) {
        startPage = totalPages - showItem + 1
    }

    let endPage = startPage < 0 ? showItem : startPage + showItem;

    if (startPage <= 0) {
        startPage = 1
    }

    const createBtn = () => {
        const btns = [];
        for (let i = startPage; i <= endPage; i++) {
            btns.push(
                <button key={i} class={`w-10 h-10 cursor-pointer flex items-center justify-center rounded-xl ${pageNumber === i ? 'bg-primary text-blue-600 shadow-sm shadow-indigo-100 font-bold' : 'text-on-surface-variant hover:bg-surface-container-low transition-all font-medium'}`} onClick={() => setPageNumber(i)}>
                    {i}
                </button>
            );
        }
        return btns;
    }

    return (
        <div class="px-6 py-4 flex items-center justify-between border-t border-outline-variant/10">
            <p class="text-sm text-on-surface-variant font-medium">
                Showing <span class="text-on-surface text-blue-600 font-bold">1-10</span> of 
                <span class="text-on-surface text-blue-600 font-bold"> 1,240</span> orders
            </p>
            <div class="flex items-center gap-2">

                {/* <!-- Previous Button Functionality --> */}
                {
                    pageNumber > 1 && (
                        <button class="w-10 h-10 flex items-center justify-center rounded-xl border border-outline-variant/30 text-on-surface-variant hover:bg-surface-container-low transition-all cursor-pointer" onClick={() => setPageNumber(pageNumber - 1)}>
                            <span class="material-symbols-outlined">chevron_left</span>
                        </button>
                    )
                }
                {
                    createBtn()
                }

                {/* <!-- Next Button Functionality --> */}
                {
                    pageNumber < totalPages && (
                        <button class="w-10 h-10 cursor-pointer flex items-center justify-center rounded-xl border border-outline-variant/30 text-on-surface-variant hover:bg-surface-container-low transition-all" onClick={() => setPageNumber(pageNumber + 1)}>
                            <span class="material-symbols-outlined">chevron_right</span>
                        </button>
                    )
                }

                {/* <button class="w-10 h-10 cursor-pointer flex items-center justify-center rounded-xl bg-primary text-on-primary shadow-sm hover:opacity-90 transition-all font-bold">
                    2
                </button>

                <button class="w-10 h-10 cursor-pointer flex items-center justify-center rounded-xl text-on-surface-variant hover:bg-surface-container-low transition-all font-medium">
                    3
                </button>

                <button class="w-10 h-10 cursor-pointer flex items-center justify-center rounded-xl text-on-surface-variant hover:bg-surface-container-low transition-all font-medium">
                    5
                </button>

                <button class="w-10 h-10 cursor-pointer flex items-center justify-center rounded-xl text-on-surface-variant hover:bg-surface-container-low transition-all font-medium">
                    6
                </button> */}

                {/* <button class="w-10 h-10 cursor-pointer flex items-center justify-center rounded-xl border border-outline-variant/30 text-on-surface-variant hover:bg-surface-container-low transition-all" onClick={() => setPageNumber(pageNumber + 1)}>
                    <span class="material-symbols-outlined">chevron_right</span>
                </button> */}
            </div>
        </div>
    );
};

export default Pagination;