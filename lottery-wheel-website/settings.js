// 加载设置
function loadSettings() {
    // 尝试从localStorage加载设置
    const savedSettings = localStorage.getItem('wheelSettings');
    if (savedSettings) {
        const settings = JSON.parse(savedSettings);
        document.getElementById('rotation-duration').value = settings.rotationDuration || 5;
        document.getElementById('rotation-count').value = settings.rotationCount || 5;
        document.getElementById('wheel-size').value = settings.wheelSize || 400;
    }
}

// 保存设置
document.getElementById('save-settings').addEventListener('click', function() {
    const rotationDuration = parseInt(document.getElementById('rotation-duration').value);
    const rotationCount = parseInt(document.getElementById('rotation-count').value);
    const wheelSize = parseInt(document.getElementById('wheel-size').value);
    
    // 验证输入
    if (rotationDuration < 1 || rotationDuration > 20) {
        alert('旋转时长应在1-20秒之间！');
        return;
    }
    
    if (rotationCount < 1 || rotationCount > 20) {
        alert('旋转圈数应在1-20之间！');
        return;
    }
    
    if (wheelSize < 200 || wheelSize > 800) {
        alert('转盘大小应在200-800像素之间！');
        return;
    }
    
    const settings = {
        rotationDuration,
        rotationCount,
        wheelSize
    };
    
    localStorage.setItem('wheelSettings', JSON.stringify(settings));
    alert('设置保存成功！');
});

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', loadSettings);