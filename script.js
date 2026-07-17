

// FILTROS
const search = document.getElementById('search');
const filterType = document.getElementById('filterType');
const filterDemand = document.getElementById('filterDemand');

search.addEventListener('keyup', filterAll);
filterType.addEventListener('change', filterAll);
filterDemand.addEventListener('change', filterAll);

function filterAll(){
    const text = search.value.toLowerCase();
    const type = filterType.value;
    const demand = filterDemand.value;

    document.querySelectorAll('#tbody tr').forEach(row=>{
        const content = row.innerText.toLowerCase();
        const rowType = row.children[8].innerText;
        const rowDemand = row.children[5].innerText;

        row.style.display =
            content.includes(text) &&
            (!type || rowType === type) &&
            (!demand || rowDemand.includes(demand))
            ? '' : 'none';
    });
}

// DARK MODE
function toggleDark(){
    document.body.classList.toggle('dark');
}