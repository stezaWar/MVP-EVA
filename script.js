// --- Data ---
const pets = [
    { id: 1, name: 'Барни', type: 'dog', breed: 'Золотистый ретривер', gender: 'male', age: '4 мес', price: '25 000 ₽', img: 'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?auto=format&fit=crop&q=80&w=600' },
    { id: 2, name: 'Мурка', type: 'cat', breed: 'Британская короткошерстная', gender: 'female', age: '3 мес', price: '12 000 ₽', img: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&q=80&w=600' },
    { id: 3, name: 'Барсик', type: 'cat', breed: 'Мейн-кун', gender: 'male', age: '5 мес', price: '35 000 ₽', img: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=600' },
    { id: 4, name: 'Джей', type: 'dog', breed: 'Корги', gender: 'male', age: '2 мес', price: '40 000 ₽', img: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=600' },
    { id: 5, name: 'Луна', type: 'dog', breed: 'Лабрадор', gender: 'female', age: '6 мес', price: '20 000 ₽', img: 'https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&q=80&w=600' },
    { id: 6, name: 'Симба', type: 'cat', breed: 'Сфинкс', gender: 'male', age: '8 мес', price: '28 000 ₽', img: 'https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?auto=format&fit=crop&q=80&w=600' },
    { id: 7, name: 'Шарик', type: 'dog', breed: 'Бигль', gender: 'male', age: '3 мес', price: '15 000 ₽', img: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&q=80&w=600' },
    { id: 8, name: 'Милка', type: 'cat', breed: 'Сиамская', gender: 'female', age: '4 мес', price: '10 000 ₽', img: 'https://images.unsplash.com/photo-1561948955-570b270e7c36?auto=format&fit=crop&q=80&w=600' },
    { id: 9, name: 'Ричард', type: 'dog', breed: 'Джек-рассел', gender: 'male', age: '7 мес', price: '18 000 ₽', img: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&q=80&w=600' }
];

// --- DOM Elements ---
const grid = document.getElementById('petsGrid');
const emptyState = document.getElementById('emptyState');
const petCount = document.getElementById('petCount');
const typeFilters = document.querySelectorAll('input[name="type"]');
const genderFilters = document.querySelectorAll('input[name="gender"]');
const breedFilter = document.getElementById('breedFilter');
const resetBtn = document.getElementById('resetBtn');

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

// Modal Elements
const modal = document.getElementById('petModal');
const modalOverlay = document.getElementById('modalOverlay');
const modalContent = document.getElementById('modalContent');
const closeModalBtn = document.getElementById('closeModal');

// --- Functions ---
function updateBreeds() {
    const selectedType = document.querySelector('input[name="type"]:checked').value;
    const breeds = [...new Set(pets.filter(p => selectedType === 'all' || p.type === selectedType).map(p => p.breed))].sort();

    const currentVal = breedFilter.value;
    breedFilter.innerHTML = '<option value="all">Все породы</option>';

    breeds.forEach(b => {
        const opt = document.createElement('option');
        opt.value = b;
        opt.textContent = b;
        breedFilter.appendChild(opt);
    });

    if (breeds.includes(currentVal)) {
        breedFilter.value = currentVal;
    } else {
        breedFilter.value = 'all';
    }
}

function renderPets() {
    const selectedType = document.querySelector('input[name="type"]:checked').value;
    const selectedGender = document.querySelector('input[name="gender"]:checked').value;
    const selectedBreed = breedFilter.value;

    const filtered = pets.filter(p => {
        return (selectedType === 'all' || p.type === selectedType) &&
               (selectedGender === 'all' || p.gender === selectedGender) &&
               (selectedBreed === 'all' || p.breed === selectedBreed);
    });

    grid.innerHTML = '';
    petCount.textContent = filtered.length;

    if (filtered.length === 0) {
        emptyState.classList.remove('hidden');
        emptyState.classList.add('flex');
        return;
    }

    emptyState.classList.add('hidden');
    emptyState.classList.remove('flex');

    filtered.forEach((p, index) => {
        const genderIcon = p.gender === 'male' ? 'fa-mars text-blue-500' : 'fa-venus text-pink-500';
        const genderText = p.gender === 'male' ? 'Мальчик' : 'Девочка';
        const typeIcon = p.type === 'dog' ? 'fa-dog' : 'fa-cat';
        const typeText = p.type === 'dog' ? 'Собака' : 'Кошка';

        const card = `
            <div class="card-enter bg-white rounded-[2rem] shadow-sm hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 overflow-hidden border border-gray-100 group flex flex-col" style="animation-delay: ${index * 0.05}s">
                <div class="relative h-64 overflow-hidden">
                    <img src="${p.img}" alt="${p.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div class="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-extrabold text-gray-700 shadow-md flex items-center gap-1.5">
                        <i class="fas ${genderIcon}"></i> ${genderText}
                    </div>
                    <div class="absolute bottom-4 left-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white px-4 py-1.5 rounded-full text-sm font-extrabold shadow-lg shadow-orange-500/40 transform translate-y-0 group-hover:-translate-y-1 transition-transform duration-300">
                        ${p.price}
                    </div>
                </div>
                <div class="p-6 flex-1 flex flex-col">
                    <div class="flex justify-between items-start mb-3">
                        <h3 class="text-2xl font-extrabold text-gray-900 group-hover:text-orange-500 transition-colors">${p.name}</h3>
                        <span class="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-orange-50 group-hover:text-orange-500 transition-colors">
                            <i class="fas ${typeIcon} text-lg"></i>
                        </span>
                    </div>
                    <p class="text-sm font-bold text-gray-500 mb-2 flex items-center gap-2">
                        <span class="w-2 h-2 rounded-full bg-orange-400"></span> ${p.breed}
                    </p>
                    <p class="text-sm font-medium text-gray-400 mb-6 flex items-center gap-2">
                        <i class="far fa-calendar-alt"></i> Возраст: ${p.age}
                    </p>
                    <button onclick="openModal(${p.id})" class="mt-auto w-full py-3.5 bg-gray-50 hover:bg-gradient-to-r hover:from-orange-500 hover:to-amber-500 text-gray-800 hover:text-white font-extrabold rounded-2xl transition-all duration-300 border border-gray-100 hover:border-transparent hover:shadow-lg hover:shadow-orange-500/30 flex items-center justify-center gap-2 group/btn">
                        Подробнее <i class="fas fa-arrow-right transform group-hover/btn:translate-x-1 transition-transform"></i>
                    </button>
                </div>
            </div>
        `;
        grid.insertAdjacentHTML('beforeend', card);
    });
}

function openModal(petId) {
    const pet = pets.find(p => p.id === petId);
    if(!pet) return;

    const typeText = pet.type === 'dog' ? 'Собака' : 'Кошка';

    document.getElementById('modalImg').src = pet.img;
    document.getElementById('modalName').textContent = pet.name;
    document.getElementById('modalBreed').textContent = pet.breed;
    document.getElementById('modalBadge').textContent = typeText;
    document.getElementById('modalGender').textContent = pet.gender === 'male' ? 'Мальчик' : 'Девочка';
    document.getElementById('modalAge').textContent = pet.age;
    document.getElementById('modalPrice').textContent = pet.price;

    modal.classList.remove('hidden');
    modal.classList.add('flex');

    // Small delay for CSS transitions to trigger
    requestAnimationFrame(() => {
        modalOverlay.classList.remove('opacity-0');
        modalContent.classList.remove('scale-95', 'opacity-0');
    });

    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modalOverlay.classList.add('opacity-0');
    modalContent.classList.add('scale-95', 'opacity-0');
    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = '';
    }, 300);
}

// --- Event Listeners ---
typeFilters.forEach(radio => radio.addEventListener('change', () => {
    updateBreeds();
    renderPets();
}));

genderFilters.forEach(radio => radio.addEventListener('change', renderPets));
breedFilter.addEventListener('change', renderPets);

resetBtn.addEventListener('click', () => {
    document.getElementById('typeAll').checked = true;
    document.getElementById('genderAll').checked = true;
    updateBreeds();
    breedFilter.value = 'all';
    renderPets();
});

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    mobileMenu.classList.toggle('flex');
});

closeModalBtn.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape' && !modal.classList.contains('hidden')) {
        closeModal();
    }
});

// --- Initialization ---
updateBreeds();
renderPets();
