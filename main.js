// pizza.html
const pizzaForm = document.getElementById("pizzaForm");

if (pizzaForm) {
  pizzaForm.addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent form from refreshing page

    const size = document.getElementById("size").value;
    const payment = document.getElementById("payment").value;

    // Get selected toppings
    const toppings = [];
    document.querySelectorAll("input[name='toppings']:checked").forEach((checkbox) => {
      toppings.push(checkbox.value);
    });

    // Get selected crust
    const crust = document.querySelector("input[name='crust']:checked");
    const crustValue = crust ? crust.value : "";

    // Validate form
    if (!size || !crustValue || !payment) {
      alert("Please fill out all required fields.");
      return;
    }

    // Display summary
    const summary = `
      <h2>Order Summary</h2>
      <p><strong>Size:</strong> ${size}</p>
      <p><strong>Toppings:</strong> ${toppings.length > 0 ? toppings.join(", ") : "None"}</p>
      <p><strong>Payment Method:</strong> ${payment}</p>
    `;
    document.getElementById("summary").innerHTML = summary;
  });
}


// shuttle.html
const shuttleForm = document.getElementById("shuttleForm");

if (shuttleForm) {
  shuttleForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const pickup = document.getElementById("pickup").value.trim();
    const destination = document.getElementById("destination").value.trim();
    const payment = document.getElementById("payment").value;

    if (!date || !time || !pickup || !destination || !payment) {
      alert("Please fill all fields");
      return;
    }

    document.getElementById("result").innerHTML = `
    <h2>Reservation Summary</h2>
    <p><strong>Date:</strong> ${date}</p>
    <p><strong>Time:</strong> ${time}</p>
    <p><strong>From:</strong> ${pickup}</p>
    <p><strong>To:</strong> ${destination}</p>
    <p><strong>Payment:</strong> ${payment}</p>
    `;
  });
};

//url-parser.html
function parseURL() {
  const url = document.getElementById("urlInput").value.trim();
  if (!url.includes("://")) {
    alert("Invalid URL format");
    return;
  }

  const split1 = url.split("://");
  const protocol = split1[0];
  const rest = split1[1].split(".");
  const allParts = [protocol, ...rest];

  const list = document.getElementById("resultList");
  list.innerHTML = "";
  allParts.forEach(part => {
    const li = document.createElement("li");
    li.textContent = part;
    list.appendChild(li);
  });
};

//map.html
function initmap() {
  // Map 1: User's current location
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition((pos) => {
      const userLocation = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      new google.maps.Map(document.getElementById("map1"), {
        center: userLocation,
        zoom: 12,        
      });
    },
    () => {
      document.getElementById("map1").innerHTML = "Failed to access location.";
    });
  }
  
  // Map 2: Toronto
  const toronto = { lat: 43.65107, lng: -79.347015 };
  new google.maps.Map(document.getElementById("map2"), {
    center: toronto,
    zoom: 12,
  });
};

