function handleFormSubmit(event) {
  event.preventDefault();

  const userDetails = {
    username: event.target.username.value,
    email: event.target.email.value,
    phone: event.target.phone.value,
  };

  axios.post(
    "https://crudcrud.com/api/YOUR_UNIQUE_API_KEY/appointmentData",
    userDetails
  )
  .then((response) => {
    displayUserOnScreen(response.data);
  })
  .catch((error) => console.log(error));

  event.target.reset();
}

window.addEventListener("DOMContentLoaded", () => {
  axios.get("https://crudcrud.com/api/YOUR_UNIQUE_API_KEY/appointmentData")
  .then((response) => {
    for (let i = 0; i < response.data.length; i++) {
      displayUserOnScreen(response.data[i]);
    }
  })
  .catch((error) => console.log(error));
});

function displayUserOnScreen(userDetails) {
  const userList = document.getElementById("userList");
  const li = document.createElement("li");

  li.textContent = `${userDetails.username} - ${userDetails.email} - ${userDetails.phone}`;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  li.appendChild(deleteBtn);

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  li.appendChild(editBtn);

  userList.appendChild(li);

  // DELETE request
  deleteBtn.addEventListener("click", () => {
    axios.delete(
      `https://crudcrud.com/api/YOUR_UNIQUE_API_KEY/appointmentData/${userDetails._id}`
    )
    .then(() => {
      userList.removeChild(li);
    })
    .catch((error) => console.log(error));
  });

  // EDIT request
  editBtn.addEventListener("click", () => {
    document.getElementById("username").value = userDetails.username;
    document.getElementById("email").value = userDetails.email;
    document.getElementById("phone").value = userDetails.phone;

    axios.delete(
      `https://crudcrud.com/api/YOUR_UNIQUE_API_KEY/appointmentData/${userDetails._id}`
    )
    .then(() => {
      userList.removeChild(li);
    })
    .catch((error) => console.log(error));
  });
}
