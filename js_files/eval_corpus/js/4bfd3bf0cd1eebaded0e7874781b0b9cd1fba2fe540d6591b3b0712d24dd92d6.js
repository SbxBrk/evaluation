
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new SharedArrayBuffer(4008);
FuzzerInjectionPoint(2);
const v4 = new Uint8Array(v2);
FuzzerInjectionPoint(3);
const v10 = {

    p(a6, a7) {
FuzzerInjectionPoint(5);
        v4.includes(16);
FuzzerInjectionPoint(6);
        return 4008;
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
v10.p();