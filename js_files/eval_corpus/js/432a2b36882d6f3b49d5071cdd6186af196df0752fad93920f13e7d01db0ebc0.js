
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = {

    set a(a2) {
FuzzerInjectionPoint(3);
    },

};
FuzzerInjectionPoint(5);
v3.toUpperCase = 7;
FuzzerInjectionPoint(6);
try { v3.toUpperCase(); } catch (e) {}