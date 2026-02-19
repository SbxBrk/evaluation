
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = %WasmStruct();
FuzzerInjectionPoint(3);
    v2[v2] = a1;
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Uint32Array.constructor = f0;
FuzzerInjectionPoint(7);
const v4 = Uint32Array.constructor;
FuzzerInjectionPoint(8);
try { v4(); } catch (e) {}
FuzzerInjectionPoint(9);