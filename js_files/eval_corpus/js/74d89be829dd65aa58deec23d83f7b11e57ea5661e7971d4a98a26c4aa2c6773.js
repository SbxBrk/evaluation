
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = {

    p(a1, a2) {
FuzzerInjectionPoint(3);
        const v3 = [2.2250738585072014e-308,0.39263242420380107,700.9901703170863,-8.010208843780207e+307,1e-15];
FuzzerInjectionPoint(4);
        const v4 = %WasmStruct();
FuzzerInjectionPoint(5);
        v3.__proto__ = v4;
FuzzerInjectionPoint(6);
        new Float32Array(v3);
FuzzerInjectionPoint(7);
        return v3;
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
v7.p();