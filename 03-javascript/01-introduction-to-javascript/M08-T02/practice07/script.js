function describePerson(...args) {
    if (args.length === 1) {
        let name = args[0];
        return "Name: " + name;
    } else if (args.length === 2) {
        let name = args[0];
        let age = args[1];
        return "Name: " + name + ", Age: " + age;
    } else if (args.length === 3) {
        let name = args[0];
        let age = args[1];
        let city = args[2];
        return "Name: " + name + ", Age: " + age + ", City: " + city;
    } else {
        return "Invalid input";
    }
}