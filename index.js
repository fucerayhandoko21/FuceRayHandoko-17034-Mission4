let mission = document.getElementById('mission');
let date = document.getElementById('date');
let level = document.getElementById('level');

let btnSave = document.getElementById('btnSave');
let btnDeleteAll = document.getElementById('btnDeleteAll'); 

let todoList = document.querySelector('.list-group');
let statNumber = document.getElementById('number'); 

function updateStatus() {
    const totalTasks = todoList.querySelectorAll('li').length;
    const completedTasks = todoList.querySelectorAll('.done-task').length;
    if (statNumber) {
        statNumber.innerHTML = `${completedTasks} / ${totalTasks}`;
    }
}

btnSave.addEventListener('click', function () {
    if (mission.value.trim() == '' || date.value.trim() == '') { 
        alert('Input Tugas dan Waktu Pengerjaan tidak boleh kosong!!');
        return;
    } 
    else {
        let todoContainer = document.querySelector('.list-group');
        let todoHTML = todoContainer.innerHTML;
        const dynamicId = 'misi-' + Date.now(); 
        
        todoHTML += `
        <li class='list-group-item border mb-3 rounded-lg p-3 bg-white'>
            <label for="${dynamicId}" class="flex justify-between gap-4 cursor-pointer">
                <div class="flex gap-3">
                    <input type="checkbox" id="${dynamicId}" class='peer w-4'>
                    <div class="flex flex-col select-none
                        peer-checked:line-through peer-checked:text-gray-700">
                        <span class="font-bold text-base">${mission.value}</span>
                        <span class="text-sm">${date.value}</span>
                        <span class="text-sm">${level.value}</span>
                    </div>
                </div>
                <div class="flex justify-end">
                    <button class="btn-delete border rounded-full bg-red-500 hover:bg-red-700 text-white h-6 w-6 flex items-center justify-center text-sm">X</button>
                </div>
            </label>
        </li>
        `;
        todoContainer.innerHTML = todoHTML;
        
        mission.value = '';
        date.value = '';
        level.value = '';
        mission.focus();

        updateStatus(); 
    }
});

document.addEventListener('click', function(event) {
    if (event.target.classList.contains('btn-delete')) {
        const listItem = event.target.closest('li');
        if (listItem) {
            listItem.remove();
            updateStatus();
        }
    }
}); 

if (btnDeleteAll && todoList) {
    btnDeleteAll.addEventListener('click', function() {
        
        if (todoList.children.length === 0) {
            alert("Daftar To-Do sudah kosong!");
            return;
        }

        if (confirm("Apakah Anda yakin ingin menghapus SEMUA item To-Do? Tindakan ini tidak dapat dibatalkan.")) {
            
            todoList.innerHTML = ''; 
            updateStatus(); 
            console.log("Semua item To-Do telah dihapus.");
        }
    });
}

document.addEventListener('change', function(event) {
    if (event.target.type === 'checkbox' && event.target.closest('.list-group')) {
        
        const checkbox = event.target;
        const listItem = checkbox.closest('li');

        if (listItem) {
            if (checkbox.checked) {
                listItem.classList.remove('bg-white');
                listItem.classList.add('bg-green-100', 'border-green-500', 'opacity-70', 'done-task');
                
            } else {
                listItem.classList.remove('bg-green-100', 'border-green-500', 'opacity-70', 'done-task');
                listItem.classList.add('bg-white');
            }
            updateStatus();
        }
    }
});
window.addEventListener('load', updateStatus);