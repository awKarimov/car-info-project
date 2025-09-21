import { moon, sun } from "./dark.js";
import { cars } from "./data.js";
import {
  elAddBtn,
  elAddModal,
  elAddNewCar,
  elCancelBtn,
  elContainer,
  elNewCarAcceleration,
  elNewCarCategory,
  elNewCarColor,
  elNewCarCountry,
  elNewCarDescription,
  elNewCarDoorCount,
  elNewCarEngine,
  elNewCarHorsepower,
  elNewCarMaxSpeed,
  elNewCarName,
  elNewCarSeatCount,
  elTemplate,
  elFullInfoModal,
  elCloseInfoModal,
  elInfoText,
  elInfoTitle,
} from "./html-elements.js";

const elButton = document.getElementById("darkMode");

if (localStorage.getItem("mode") === "dark") {
  document.body.classList.add("dark");
  elButton.innerHTML = moon;
} else {
  elButton.innerHTML = sun;
}

elButton.addEventListener("click", () => {
  if (document.body.classList.contains("dark")) {
    document.body.classList.remove("dark");
    localStorage.setItem("mode", "light");
    elButton.innerHTML = sun;
  } else {
    document.body.classList.add("dark");
    localStorage.setItem("mode", "dark");
    elButton.innerHTML = moon;
  }
});

let vehicles = JSON.parse(localStorage.getItem("cars"))
  ? JSON.parse(localStorage.getItem("cars"))
  : [...cars];

function save() {
  localStorage.setItem("cars", JSON.stringify(vehicles));
}

function reset() {
  elNewCarName.value = "";
  elNewCarCountry.value = "";
  elNewCarCategory.value = "";
  elNewCarColor.value = "";
  elNewCarDescription.value = "";
  elAddModal.classList.add("hidden");
}

let editId = null;

function carInfo() {
  elContainer.innerHTML = "";
  vehicles.forEach((car) => {
    const clone = elTemplate.content.cloneNode(true);

    const elTitle = clone.querySelector(".car-name");
    const elDescription = clone.querySelector(".car-desc");
    const elCountry = clone.querySelector(".car-country");
    const elCategory = clone.querySelector(".car-category");
    const elCarColor = clone.querySelector(".car-color");
    const deleteButton = clone.querySelector(".delete-btn");
    const elMaxSpeed = clone.querySelector(".max-speed");
    const elDetailBtn = clone.querySelector(".details-btn");
    const elEditBtn = clone.querySelector(".edit-btn");

    deleteButton.addEventListener("click", () => {
      const check = confirm("Haqiqatan ham bu avtomobilni o'chirmoqchimisiz?");

      if (check) {
        vehicles = vehicles.filter((el) => el.id !== car.id);
      }
      carInfo();
      save();
    });

    elEditBtn.addEventListener("click", () => {
      editId = car.id;
      elAddModal.classList.remove("hidden");

      elNewCarName.value = car.name;
      elNewCarCountry.value = car.country;
      elNewCarCategory.value = car.category;
      elNewCarColor.value = car.colorName;
      elNewCarDescription.value = car.description;
      elNewCarDoorCount.value = car.doorCount;
      elNewCarSeatCount.value = car.seatCount;
      elNewCarMaxSpeed.value = car.maxSpeed;
      elNewCarAcceleration.value = car.acceleration;
      elNewCarHorsepower.value = car.horsepower;
      elNewCarEngine.value = car.engine;
    });

    elDetailBtn.addEventListener("click", () => {
      elFullInfoModal.classList.remove("hidden");
      elInfoTitle.textContent = car.name;
      elInfoText.textContent = `${car.description}, ${car.country}da ishlab chiqarilgan, rangi: ${car.colorName}, eshiklari ${car.doorCount}ta, o\`rindiqlari soni: ${car.seatCount}, maksimal tezligi ${car.maxSpeed}gacha chiqa oladi, tezlanishi esa ${car.acceleration} ga teng, bu avtomobilda ${car.horsepower}ta ot kuchi mavjud dvigateli esa ${car.engine} `;
    });

    elTitle.textContent = car.name;
    elDescription.textContent = car.description;
    elCountry.textContent = `Davlat: ${car.country}`;
    elCategory.textContent = `Turkumi: ${car.category}`;
    elCarColor.textContent = `Rangi: ${car.colorName}`;
    elMaxSpeed.textContent = `Maksimal tezlanish: ${car.maxSpeed}`;

    elContainer.appendChild(clone);
  });
}

carInfo();

elAddBtn.addEventListener("click", () => {
  elAddModal.classList.remove("hidden");
});

elCancelBtn.addEventListener("click", () => {
  elAddModal.classList.add("hidden");
});

function addNewCar() {
  return {
    id: window.crypto.randomUUID(),
    name: elNewCarName.value.trim(),
    country: elNewCarCountry.value.trim(),
    category: elNewCarCategory.value.trim(),
    colorName: elNewCarColor.value.trim(),
    description: elNewCarDescription.value.trim(),
    doorCount: elNewCarDoorCount.value.trim(),
    seatCount: elNewCarSeatCount.value.trim(),
    maxSpeed: elNewCarMaxSpeed.value.trim(),
    acceleration: elNewCarAcceleration.value.trim(),
    horsepower: elNewCarHorsepower.value.trim(),
    engine: elNewCarEngine.value.trim(),
  };
}

elAddNewCar.addEventListener("click", (e) => {
  e.preventDefault();

  if (
    !elNewCarName.value.trim() ||
    !elNewCarCountry.value.trim() ||
    !elNewCarCategory.value.trim() ||
    !elNewCarColor.value.trim() ||
    !elNewCarDescription.value.trim() ||
    !elNewCarDoorCount.value.trim() ||
    !elNewCarSeatCount.value.trim() ||
    !elNewCarMaxSpeed.value.trim() ||
    !elNewCarAcceleration.value.trim() ||
    !elNewCarHorsepower.value.trim() ||
    !elNewCarEngine.value.trim()
  ) {
    alert("Iltimos, barcha maydonlarni to`ldiring!");
    return;
  }

  const newCar = addNewCar();

  if (editId) {
    const result = vehicles.findIndex((el) => el.id === editId);
    vehicles[result] = { ...newCar, id: editId };
    editId = null;
  } else {
    vehicles.unshift(newCar);
  }

  carInfo();
  save();
  reset();
});

elCloseInfoModal.addEventListener("click", () => {
  elFullInfoModal.classList.add("hidden");
});
