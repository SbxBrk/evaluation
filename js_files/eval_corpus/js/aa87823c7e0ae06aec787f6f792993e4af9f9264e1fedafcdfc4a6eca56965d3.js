
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array();
FuzzerInjectionPoint(2);
v2[54] = 10000;
FuzzerInjectionPoint(3);
const v4 = { maxByteLength: 2018 };
FuzzerInjectionPoint(4);
const v14 = {

    p(a6, a7) {
FuzzerInjectionPoint(6);
        const v10 = new ArrayBuffer(257, v4);
FuzzerInjectionPoint(7);
        const v12 = new Int32Array(v10);
FuzzerInjectionPoint(8);
        return v12.set(v2);
FuzzerInjectionPoint(9);
    },

};
FuzzerInjectionPoint(11);
v14["p"]();