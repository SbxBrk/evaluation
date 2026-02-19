
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v16 = {

    m(a2, a3, a4) {
FuzzerInjectionPoint(3);
        const v7 = { maxByteLength: 65537 };
FuzzerInjectionPoint(4);
        const v10 = new SharedArrayBuffer(257, v7);
FuzzerInjectionPoint(5);
        const v11 = new Uint8Array(v10);
FuzzerInjectionPoint(6);
        const v13 = new SharedArrayBuffer(3936, v7);
FuzzerInjectionPoint(7);
        const v14 = new Float32Array(v13);
FuzzerInjectionPoint(8);
        v14.set(v11);
FuzzerInjectionPoint(9);
        return a4;
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
v16.m();