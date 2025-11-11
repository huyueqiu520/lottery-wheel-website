// 转盘配置
let config = {
    items: ['一等奖', '二等奖', '三等奖', '四等奖', '五等奖', '六等奖', '七等奖', '八等奖'],
    rotationDuration: 5, // 旋转时长（秒）
    rotationCount: 5,    // 旋转圈数
    wheelSize: 400       // 转盘大小
};

// 画转盘
function drawWheel() {
    const canvas = document.getElementById('wheel');
    const ctx = canvas.getContext('2d');
    
    // 根据配置设置画布大小
    canvas.width = config.wheelSize;
    canvas.height = config.wheelSize;
    
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 10;
    
    const anglePerItem = (2 * Math.PI) / config.items.length;
    
    // 绘制每个扇形
    for (let i = 0; i < config.items.length; i++) {
        const startAngle = i * anglePerItem;
        const endAngle = (i + 1) * anglePerItem;
        
        // 设置颜色
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.closePath();
        
        // 交替颜色
        ctx.fillStyle = i % 2 === 0 ? '#ff6b6b' : '#4ecdc4';
        ctx.fill();
        
        // 边框
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // 绘制文字
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(startAngle + anglePerItem / 2);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 16px Arial';
        ctx.fillText(config.items[i], radius - 20, 5);
        ctx.restore();
    }
    
    // 绘制中心圆
    ctx.beginPath();
    ctx.arc(centerX, centerY, 20, 0, 2 * Math.PI);
    ctx.fillStyle = '#333';
    ctx.fill();
    
    // 绘制指针
    ctx.beginPath();
    ctx.moveTo(centerX, 10);
    ctx.lineTo(centerX - 15, 30);
    ctx.lineTo(centerX + 15, 30);
    ctx.closePath();
    ctx.fillStyle = '#ff4757';
    ctx.fill();
}

// 旋转转盘
let isSpinning = false;

function spinWheel() {
    if (isSpinning) return;
    
    isSpinning = true;
    const spinBtn = document.getElementById('spin-btn');
    spinBtn.disabled = true;
    spinBtn.textContent = '抽奖中...';
    
    const canvas = document.getElementById('wheel');
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    
    // 随机选择一个奖项
    const randomIndex = Math.floor(Math.random() * config.items.length);
    const selectedPrize = config.items[randomIndex];
    
    // 计算旋转角度 (确保指向所选奖项的中心)
    const anglePerItem = (2 * Math.PI) / config.items.length;
    const targetAngle = (randomIndex * anglePerItem) + (anglePerItem / 2);
    const totalRotation = (config.rotationCount * 2 * Math.PI) + (2 * Math.PI - targetAngle);
    
    // 旋转动画
    const startTime = Date.now();
    const duration = config.rotationDuration * 1000;
    const startRotation = canvas.style.transform ? parseFloat(canvas.style.transform.replace('rotate(', '').replace('deg)', '')) : 0;
    const targetRotation = (startRotation + (totalRotation * 180 / Math.PI)) % (360 * 10);
    
    function animate() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // 使用缓动函数
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentRotation = startRotation + (easeOut * (targetRotation - startRotation));
        
        canvas.style.transform = `rotate(${currentRotation}deg)`;
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            // 动画结束
            spinBtn.disabled = false;
            spinBtn.textContent = '开始抽奖';
            isSpinning = false;
            
            // 显示结果
            document.getElementById('result').innerHTML = `<p>恭喜您获得: <span style="color: #ff6b6b; font-size: 1.8em;">${selectedPrize}</span></p>`;
        }
    }
    
    animate();
}

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', function() {
    // 加载保存的内容和设置
    const savedItems = localStorage.getItem('wheelItems');
    if (savedItems) {
        config.items = JSON.parse(savedItems);
    }
    
    const savedSettings = localStorage.getItem('wheelSettings');
    if (savedSettings) {
        const settings = JSON.parse(savedSettings);
        config.rotationDuration = settings.rotationDuration || config.rotationDuration;
        config.rotationCount = settings.rotationCount || config.rotationCount;
        config.wheelSize = settings.wheelSize || config.wheelSize;
    }
    
    drawWheel();
    
    // 为旋转按钮添加事件监听器
    document.getElementById('spin-btn').addEventListener('click', spinWheel);
});