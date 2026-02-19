
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = {

    [0.6460206421979412]: "g",

    get g() {
FuzzerInjectionPoint(4);
        return "g";
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
const v7 = {

    get unscopables() {
FuzzerInjectionPoint(9);
        this.constructor.seal(v3);
FuzzerInjectionPoint(10);
        return 0.6460206421979412;
FuzzerInjectionPoint(11);
    },

};
FuzzerInjectionPoint(13);
v7.unscopables;