const users = [];

exports.addUser = (user) => {
    users.push(user);
};

exports.getUsers = () => {
    return users;
};