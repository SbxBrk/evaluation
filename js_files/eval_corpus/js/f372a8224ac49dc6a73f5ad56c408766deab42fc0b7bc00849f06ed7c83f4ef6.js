
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    return Int32Array();
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = Symbol.iterator;
FuzzerInjectionPoint(5);
SharedArrayBuffer[v7] = f2;
FuzzerInjectionPoint(6);
function f10(a11) {
FuzzerInjectionPoint(7);
    try { Uint16Array.filter(1000, ...SharedArrayBuffer, -4294967295); } catch (e) {}
FuzzerInjectionPoint(8);
    %OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(9);
    return Symbol;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f10();
FuzzerInjectionPoint(12);
f10();
FuzzerInjectionPoint(13);
f10(v7);
FuzzerInjectionPoint(14);