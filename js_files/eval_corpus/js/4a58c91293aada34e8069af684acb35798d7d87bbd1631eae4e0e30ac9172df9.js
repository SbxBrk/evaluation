
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v8 = {

    toString(a2, a3) {
FuzzerInjectionPoint(3);
        Int32Array.roundingIncrement = 5;
FuzzerInjectionPoint(4);
        (6).toLocaleString("number", Int32Array);
FuzzerInjectionPoint(5);
        return this;
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
try { v8.toString(); } catch (e) {}