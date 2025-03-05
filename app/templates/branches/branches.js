const hiddenSmElements = document.querySelectorAll('[data-element="td-hidden_sm"]');
const hiddenXsSmElements = document.querySelectorAll('[data-element="td-hidden_xs"], [data-element="td-hidden_sm"]');

const toogleTableExpanding = (table, tableContainer, tableButton) => {
    const currentTable = document.querySelector(`[data-element="${table}"]`);
    currentTable.querySelectorAll('[data-element="td-hidden"]').forEach(el => el.classList.toggle('hidden'));
    document.querySelector(`[data-element="${tableContainer}"]`).classList.toggle('branches__table-container_active');
    currentTable.classList.toggle('branches__table-active');

    tableButton.textContent = currentTable.classList.contains('branches__table-active') ? 'Close full table' : 'Open full table';
}

document.body.addEventListener('click', (e) => {
    const {target: {dataset: {element : elementData}}} = e;
    switch(elementData){
        case 'table-button':
            toogleTableExpanding('branches-table', 'table-container', e.target);
            break;
        case 'currency-table-button':
            toogleTableExpanding('currency-branches-table', 'currency-table-container', e.target);
            break;
        default: 
            break;
    }
})



const addHiddenClass = (elements) => {
  elements.forEach(el => el.classList.add('hidden'));
} 

const removeHiddenClass = (elements) => {
  elements.forEach(el => el.classList.remove('hidden'))
}

const changeColumnsVisibility = () => {
    document.body.offsetWidth <= 768 && document.body.offsetWidth > 569 ?
    addHiddenClass(hiddenSmElements)
    : document.body.offsetWidth <= 568 
    ? addHiddenClass(hiddenXsSmElements)
    : removeHiddenClass(hiddenXsSmElements);
}

window.onload = () => {
  changeColumnsVisibility();
}

window.addEventListener('resize', () => {
    changeColumnsVisibility();
})