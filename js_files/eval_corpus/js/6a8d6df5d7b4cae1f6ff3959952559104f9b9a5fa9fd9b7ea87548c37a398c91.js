
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = {

    set b(a2) {
FuzzerInjectionPoint(3);
        for (let v3 = 0; v3 < 32; v3++) {
FuzzerInjectionPoint(4);
            super[null] = v3;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
Math.tan(1000000.0);