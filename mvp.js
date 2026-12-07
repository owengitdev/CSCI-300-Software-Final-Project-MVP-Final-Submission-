const assert = require('node:assert/strict');

 const modal = document.getElementById("myModal");
                const btn = document.getElementById("myBtn");
                const span = document.getElementsByClassName("close")[0];
                const taskList = document.getElementById("taskList");
                const noTaskMessage = document.querySelector(".no-tasks");


                document.getElementById('openModal').addEventListener('click', () => modal.showModal());

                document.getElementById('closeModal').addEventListener('click', () => modal.close());
                
                document.getElementById('cancelModal').addEventListener('click', () => modal.close());

                document.querySelectorAll('.add-task').forEach(button => {
                button.addEventListener('click', () => {
                const status = button.closest('.column').dataset.status;
                document.getElementById('taskStatus').value = status;
                modal.showModal();
                });
                });

function showToast(message) {
    toast.nextContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
    
}

function updateCounts(){
    document.querySelectorAll('.column').forEach(column => {
        const count = column.querySelectorAll('.task').length;
        column.querySelector('.task-count').textContent = count;
    });

    document.getElementById('todoCount').textContent = document.querySelectorAll('.column[data-status="todo"] .task').length;

    document.getElementById('inProgressCount').textContent = document.querySelectorAll('.column[data-status="in-progress"] .task').length;

    document.getElementById('doneCount').textContent = document.querySelectorAll('.column[data-status="done"] .task').length;

}


form.addEventListener('submit', event => {
    event.preventDefault();
    const name = document.getElementById('taskName').value.trim();
    const description = document.getElementById('taskDescription').value.trim();
    const status = document.getElementById('taskStatus').value;
    const category = document.getElementById('taskCategory').value;
    if (!name) return;

    const labels = { design:'DESIGN', dev:'DEVELOPMENT', marketing:'MARKETING', research:'RESEARCH' };

    const card = document.createElement('article');
    card.className = 'card' + (status === 'done' ? ' done' : '');
    card.dataset.status = status;
    card.innerHTML = `<span class="tag ${category}">${labels[category]}</span><h3></h3><div class="card-meta"><span>${status === 'done' ? '✓ Just now' : '○ Just added'}</span><span class="mini-avatar">AM</span></div>`;
      card.querySelector('h3').textContent = name;

      const column = document.querySelector(`.column[data-status="${status}"]`);
      column.insertBefore(card, column.querySelector('.add-task'));
      form.reset();
      modal.close();
      updateCounts();
      showToast('Task created successfully');
    }); 

    document.getElementById('searchBtn').addEventListener('click', () => {
        const query = prompt('Search tasks');
      if (!query) return;
      let matches = 0;
        document.querySelectorAll('.card h3').forEach(title => {
            const match = title.textContent.toLowerCase().includes(query.toLowerCase());
            title.closest('.card').style.display = match ? '2px solid #7c63ce' : 'none';
            if (match) matches++;
        });
        showToast(`${matches} matching task${matches === 1 ? '' : 's'} found`);
    });

    document.querySelectorAll('.nav button').forEach(button => {
        button.addEventListener('click', () => {
            document.querySelectorAll('.nav button').forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            if (button.classList.contains('active')) return; 
            showToast(`${button.textContent.trim()} selected`);
        });
    });