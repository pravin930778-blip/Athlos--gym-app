// Save User Profile
function saveProfile() {
  let name = document.getElementById("name").value;
  let weight = document.getElementById("weight").value;
  let height = document.getElementById("height").value;

  if (!name || !weight || !height) {
    alert("Please fill all profile details!");
    return;
  }

  let profile = { name, weight, height };
  localStorage.setItem("profile", JSON.stringify(profile));
  alert("Profile saved successfully!");
  displayProfile();
}

// Add Workout
function addWorkout() {
  let exercise = document.getElementById("exercise").value;
  let sets = document.getElementById("sets").value;
  let reps = document.getElementById("reps").value;
  let weightUsed = document.getElementById("weightUsed").value;

  if (!exercise || !sets || !reps || !weightUsed) {
    alert("Please fill all workout details!");
    return;
  }

  let workouts = JSON.parse(localStorage.getItem("workouts")) || [];
  workouts.push({ exercise, sets, reps, weightUsed });
  localStorage.setItem("workouts", JSON.stringify(workouts));

  displayWorkouts();

  document.getElementById("exercise").value = "";
  document.getElementById("sets").value = "";
  document.getElementById("reps").value = "";
  document.getElementById("weightUsed").value = "";
}

// Display Profile
function displayProfile() {
  let data = localStorage.getItem("profile");
  if (data) {
    let profile = JSON.parse(data);
    document.getElementById("name").value = profile.name;
    document.getElementById("weight").value = profile.weight;
    document.getElementById("height").value = profile.height;
  }
}

// Display Workouts
function displayWorkouts() {
  let workouts = JSON.parse(localStorage.getItem("workouts")) || [];
  let list = document.getElementById("workoutList");
  list.innerHTML = "";
  workouts.forEach((w, index) => {
    let li = document.createElement("li");
    li.textContent = `${w.exercise} - ${w.sets}x${w.reps} @ ${w.weightUsed}kg`;
    list.appendChild(li);
  });
}

// Load data on page load
window.onload = function () {
  displayProfile();
  displayWorkouts();
};
