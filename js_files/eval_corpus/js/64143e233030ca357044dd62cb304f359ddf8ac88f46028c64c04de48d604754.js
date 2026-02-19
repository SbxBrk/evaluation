
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v7 = -Math.pow(Uint8Array, v1);
FuzzerInjectionPoint(4);
    try { undefined.sort(v7); } catch (e) {}
FuzzerInjectionPoint(5);
    return undefined;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);