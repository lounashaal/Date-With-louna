let dateSelection = {
    date: '',
    time: '',
    place: ''
};

function navigate(currentStepId, nextStepId) {
    document.getElementById(currentStepId).classList.add('hidden');
    document.getElementById(nextStepId).classList.remove('hidden');
}

// 1. الانتقال من الواجهة الأولى للثانية (Yes button)
document.getElementById('yes-btn').addEventListener('click', function() {
    navigate('step-1', 'step-2');
    confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
    });
});

// 2. الانتقال من الواجهة الثانية للثالثة
document.getElementById('next-to-date').addEventListener('click', function() {
    navigate('step-2', 'step-3');
});

// 3. الانتقال من الواجهة الثالثة للرابعة
document.getElementById('next-to-food').addEventListener('click', function() {
    const dateVal = document.getElementById('date-input').value;
    const timeVal = document.getElementById('time-input').value;

    if (!dateVal || !timeVal) {
        alert('Please pick both Date and Time! 📅⏰');
        return;
    }

    dateSelection.date = dateVal;
    dateSelection.time = timeVal;
    navigate('step-3', 'step-4');
});

// 4. الانتقال من الواجهة الرابعة للخامسة والأخيرة (تم التصحيح هنا ليتوافق مع HTML)
document.getElementById('finish-btn').addEventListener('click', function() {
    const selectedPlace = document.querySelector('input[name="place"]:checked');

    if (!selectedPlace) {
        alert('Please pick a place! 🗺️');
        return;
    }

    dateSelection.place = selectedPlace.value;

    // هنا قمنا بتعديل الـ IDs لتطابق الـ HTML الجديد تماماً وتمنع تعطل الكود
    document.getElementById('summary-date').innerText = dateSelection.date;
    document.getElementById('summary-time').innerText = dateSelection.time;
    document.getElementById('summary-place').innerText = dateSelection.place; 

    navigate('step-4', 'step-5');
});

// 5. زر نسخ الخطة النهائي
document.getElementById('copy-btn').addEventListener('click', function() {
    const textToCopy = `It's a date! 💖
📅 Day: ${dateSelection.date}
⏰ When: ${dateSelection.time}
📍 Place: ${dateSelection.place}
I'll be outside! ✨`;

    navigator.clipboard.writeText(textToCopy).then(() => {
        alert('Plan copied successfully! Send it over 🚀');
    }).catch(err => {
        console.error('Failed to copy text: ', err);
    });
});