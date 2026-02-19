
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = {

    toString(a1, a2) {
FuzzerInjectionPoint(3);
        Int32Array.roundingIncrement = 6;
FuzzerInjectionPoint(4);
        return (6).toLocaleString("number", Int32Array);
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
try { v7.toString(); } catch (e) {}