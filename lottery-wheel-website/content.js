// 加载转盘内容
function loadItems() {
    const itemsContainer = document.getElementById('items-container');
    itemsContainer.innerHTML = '';
    
    // 尝试从localStorage加载内容
    const savedItems = localStorage.getItem('wheelItems');
    const items = savedItems ? JSON.parse(savedItems) : ['一等奖', '二等奖', '三等奖', '四等奖', '五等奖', '六等奖', '七等奖', '八等奖'];
    
    items.forEach((item, index) => {
        addItemInput(itemsContainer, item, index);
    });
}

// 添加输入框
function addItemInput(container, value = '', index) {
    const div = document.createElement('div');
    div.className = 'item-input';
    div.innerHTML = `
        <input type="text" value="${value}" placeholder="输入奖项名称" data-index="${index}">
        <button type="button" onclick="removeItem(this)">删除</button>
    `;
    container.appendChild(div);
}

// 删除项目
function removeItem(button) {
    button.parentElement.remove();
    reindexInputs();
}

// 重新索引输入框
function reindexInputs() {
    const inputs = document.querySelectorAll('.item-input input');
    inputs.forEach((input, index) => {
        input.dataset.index = index;
    });
}

// 添加新项目
document.getElementById('add-item').addEventListener('click', function() {
    const itemsContainer = document.getElementById('items-container');
    const currentIndex = itemsContainer.children.length;
    addItemInput(itemsContainer, '', currentIndex);
});

// 保存内容
document.getElementById('save-content').addEventListener('click', function() {
    const inputs = document.querySelectorAll('.item-input input');
    const items = Array.from(inputs).map(input => input.value.trim()).filter(value => value !== '');
    
    if (items.length < 2) {
        alert('请至少设置2个奖项！');
        return;
    }
    
    localStorage.setItem('wheelItems', JSON.stringify(items));
    alert('内容保存成功！');
});

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', loadItems);