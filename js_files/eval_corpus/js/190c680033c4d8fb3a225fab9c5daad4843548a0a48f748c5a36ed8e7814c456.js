
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    valueOf(a2) {
FuzzerInjectionPoint(3);
        const v3 = %WasmStruct();
FuzzerInjectionPoint(4);
        delete v3[1];
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v5 = new C0();
FuzzerInjectionPoint(8);
try { v5.valueOf(); } catch (e) {}