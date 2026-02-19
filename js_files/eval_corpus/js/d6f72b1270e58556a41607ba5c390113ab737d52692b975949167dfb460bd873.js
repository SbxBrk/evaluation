
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(129);
FuzzerInjectionPoint(2);
const v3 = [Array,v2];
FuzzerInjectionPoint(3);
const v9 = {

    toString(a5, a6, a7, a8) {
FuzzerInjectionPoint(5);
        Object.defineProperty(v2, v3, { configurable: true, enumerable: true, get: Array, set: Array });
FuzzerInjectionPoint(6);
        return a5;
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
v9.toString();