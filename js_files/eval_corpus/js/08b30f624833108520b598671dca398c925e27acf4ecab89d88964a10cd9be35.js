
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(Int16Array);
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
        v12.set(v2);
FuzzerInjectionPoint(8);
        return a7;
FuzzerInjectionPoint(9);
    },

};
FuzzerInjectionPoint(11);
v14["p"]();