
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = %WasmArray();
FuzzerInjectionPoint(3);
    return a1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = constructor(constructor);
FuzzerInjectionPoint(6);
try { v5.decodeURIComponent(f0); } catch (e) {}
FuzzerInjectionPoint(7);