const backEndUrl = "http://localhost:4000/api/users";

const addUser = userDetails => {
  return axios
    .post(`${backEndUrl}/add`, userDetails)
    .then(() => {
      console.log("New User added");
    })
    .catch(err => {
      return err;
    });
};

async function handleFormSubmit(event) {
  event.preventDefault();
  const username = document.querySelector("#name");
  const email = document.querySelector("#email");
  const password = document.querySelector("#password");
  const userDetails = {
    username: username.value,
    email: email.value,
    password: password.value
  };
  console.log(userDetails);
  await addUser(userDetails);
  username.value = "";
  email.value = "";
  password.value = "";
}
