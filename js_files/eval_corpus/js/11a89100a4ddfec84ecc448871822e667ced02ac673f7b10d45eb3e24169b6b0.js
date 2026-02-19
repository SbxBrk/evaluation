
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    m(a2) {
FuzzerInjectionPoint(3);
        const v3 = %WasmStruct();
FuzzerInjectionPoint(4);
        return v3;
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v4 = new C0();
FuzzerInjectionPoint(8);
const v5 = v4.m(C0, v4, v4, v4, C0);
FuzzerInjectionPoint(9);
(-9 >>> -9) in v5;