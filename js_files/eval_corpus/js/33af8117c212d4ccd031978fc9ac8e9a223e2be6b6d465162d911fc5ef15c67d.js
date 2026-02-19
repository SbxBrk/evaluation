
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(1024);
FuzzerInjectionPoint(2);
const v9 = {

    p(a4, a5) {
FuzzerInjectionPoint(4);
        ({}).constructor.values(v2);
FuzzerInjectionPoint(5);
        return Uint16Array;
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
v9["p"]();