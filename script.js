document.addEventListener('DOMContentLoaded', function () {
    const categoryFilter = document.getElementById('category');
    const levelFilter = document.getElementById('level');
    const courseCards = document.querySelectorAll('.course-card');
  
    function filterCourses() {
      const selectedCategory = categoryFilter.value;
      const selectedLevel = levelFilter.value;
  
      courseCards.forEach(card => {
        const category = card.getAttribute('data-category');
        const level = card.getAttribute('data-level');
  
        if (
          (selectedCategory === 'all' || category === selectedCategory) &&
          (selectedLevel === 'all' || level === selectedLevel)
        ) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    }
  
    categoryFilter.addEventListener('change', filterCourses);
    levelFilter.addEventListener('change', filterCourses);
  });
  // Обработка модального окна записи
document.addEventListener('DOMContentLoaded', function() {
    // Получаем элементы
    const modal = document.getElementById('signup-modal');
    const signupBtns = document.querySelectorAll('.signup-btn');
    const closeBtn = document.querySelector('.close');
    const courseNameInput = document.getElementById('course-name');
    const signupForm = document.getElementById('signup-form');
    
    // Для каждой кнопки "Записаться"
    signupBtns.forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        // Устанавливаем название курса в форму
        const courseName = this.closest('.course-card').querySelector('h3').textContent;
        courseNameInput.value = courseName;
        // Показываем модальное окно
        modal.style.display = 'block';
      });
    });
    
    // Закрытие модального окна
    closeBtn.addEventListener('click', function() {
      modal.style.display = 'none';
    });
    
    // Закрытие при клике вне окна
    window.addEventListener('click', function(e) {
      if (e.target === modal) {
        modal.style.display = 'none';
      }
    });
    
    // Обработка формы
    signupForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Собираем данные формы
      const formData = {
        course: courseNameInput.value,
        name: document.getElementById('user-name').value,
        email: document.getElementById('user-email').value,
        phone: document.getElementById('user-phone').value
      };
      
      // Здесь можно отправить данные на сервер
      console.log('Форма отправлена:', formData);
      
      // Показываем сообщение об успехе
      alert('Ваша заявка принята! Мы свяжемся с вами в ближайшее время.');
      
      // Закрываем модальное окно
      modal.style.display = 'none';
      
      // Очищаем форму
      signupForm.reset();
    });
  });