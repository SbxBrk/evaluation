
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = {

    set a(a1) {
FuzzerInjectionPoint(3);
        try { JSON.rawJSON("n"); } catch (e) {}
FuzzerInjectionPoint(4);
    },

};
FuzzerInjectionPoint(6);
v5.a = v5;