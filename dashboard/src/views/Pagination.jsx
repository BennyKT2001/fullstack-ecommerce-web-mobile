import React from 'react';

const Pagination = ({ pageNumber, setPageNumber, totalItems, perPage, showItem }) => {
    let totalPages = Math.ceil(totalItems / perPage);
    let startPage = pageNumber
    let difPage = totalPages - pageNumber

    if (difPage < showItem) {
        startPage = totalPages - showItem + 1
    }

    let endPage = startPage < 0 ? showItem : startPage + showItem;

    return (
        <div>
            Page {pageNumber} of {totalPages}
        </div>
    );
};

export default Pagination;