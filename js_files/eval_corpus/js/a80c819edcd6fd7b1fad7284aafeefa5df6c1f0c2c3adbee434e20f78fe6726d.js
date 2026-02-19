
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = %WasmArray();
FuzzerInjectionPoint(5);
v5 instanceof F0;
FuzzerInjectionPoint(6);
Math.sin(257);
FuzzerInjectionPoint(7);
Math.atan(257);
FuzzerInjectionPoint(8);