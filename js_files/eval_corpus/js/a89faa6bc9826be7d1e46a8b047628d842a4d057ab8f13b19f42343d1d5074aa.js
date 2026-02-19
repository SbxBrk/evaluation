
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(6);
FuzzerInjectionPoint(2);
const v4 = { maxByteLength: 2018 };
FuzzerInjectionPoint(3);
const v14 = {

    p(a6, a7) {
FuzzerInjectionPoint(5);
        const v10 = new ArrayBuffer(257, v4);
FuzzerInjectionPoint(6);
        const v12 = new Int32Array(v10);
FuzzerInjectionPoint(7);
        return v12.set(v2);
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
v14["p"]();