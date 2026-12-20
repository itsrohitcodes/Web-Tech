function multiply() {
    if (arguments.length === 0) {
        return "No arguments provided";
    } else if (arguments.length === 1) {
        return arguments[0];
    } else {
        let result = 1;

        for (let i = 0; i < arguments.length; i++) {
            result *= arguments[i];
        }

        return result;
    }
}