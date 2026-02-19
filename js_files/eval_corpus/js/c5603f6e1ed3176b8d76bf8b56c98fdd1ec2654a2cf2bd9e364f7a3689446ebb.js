
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [128,847013280,-536870912];
FuzzerInjectionPoint(2);
const v3 = new Uint8Array(4096);
FuzzerInjectionPoint(3);
const v9 = {

    toString(a5, a6) {
FuzzerInjectionPoint(5);
        a5.set(v0);
FuzzerInjectionPoint(6);
        return a5.sort();
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
v9.toString(v3);