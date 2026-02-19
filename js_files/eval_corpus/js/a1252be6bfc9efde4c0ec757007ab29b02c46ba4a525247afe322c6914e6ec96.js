
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = %WasmStruct();
FuzzerInjectionPoint(2);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    a4[0];
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F2(Set);
FuzzerInjectionPoint(7);
new F2(v1);
FuzzerInjectionPoint(8);