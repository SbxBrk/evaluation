
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint16Array(1073741824);
FuzzerInjectionPoint(2);
const v6 = {

    m(a4, a5) {
FuzzerInjectionPoint(4);
        return a5;
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
v6.m();