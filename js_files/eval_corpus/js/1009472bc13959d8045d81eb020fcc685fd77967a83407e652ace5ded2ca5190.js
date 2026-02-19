
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v16 = {

    m(a1, a2, a3) {
FuzzerInjectionPoint(3);
        const v6 = { maxByteLength: 65537 };
FuzzerInjectionPoint(4);
        const v9 = new SharedArrayBuffer(257, v6);
FuzzerInjectionPoint(5);
        const v10 = new Uint8Array(v9);
FuzzerInjectionPoint(6);
        const v13 = new SharedArrayBuffer(3936, v6);
FuzzerInjectionPoint(7);
        const v14 = new Int32Array(v13);
FuzzerInjectionPoint(8);
        v14.set(v10);
FuzzerInjectionPoint(9);
        return this;
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
v16.m();