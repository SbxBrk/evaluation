
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { 2: "sort", 1073741823: 512 };
FuzzerInjectionPoint(2);
const v6 = {

    h: "string",

    set d(a5) {
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
v6.h = v6;