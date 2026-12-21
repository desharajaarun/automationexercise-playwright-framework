
function randomString(length = 6) {
  return Math.random().toString(36).substring(2, 2 + length);
}

function randomNumber(length = 6) {
  return Math.floor(Math.random() * 10 ** length)
    .toString()
    .padStart(length, '0');
}

function generateUser() {
  const unique = randomString(5);
  const timestamp = Date.now();

  return {
    name: `User${unique}`,
    email: `user${timestamp}${unique}@mail.com`,
    password: `Pass${unique}123`,
    firstName: `First${unique}`,
    lastName: `Last${unique}`,
    company: `Company${unique}`,
    address1: `Street ${randomNumber(3)}`,
    address2: `Apt ${randomNumber(2)}`,
    country: 'India',
    state: `State${unique}`,
    city: `City${unique}`,
    zipcode: randomNumber(6),
    mobile: `9${randomNumber(9)}`
  };
}

module.exports = { generateUser };
