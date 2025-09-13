
    document.getElementById('spinButton').addEventListener('click', function() {
        const result = spinWheel();
        document.getElementById('result').innerText = `You won: ${result}`;
    });

    function spinWheel() {
        const rewards = ['500 Coins', '1 Free Spin', 'Bonus Prize', 'No Prize', '1000 Coins'];
        return rewards[Math.floor(Math.random() * rewards.length)];
    }
    