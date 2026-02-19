
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return Uint16Array;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
    const v9 = {};
FuzzerInjectionPoint(6);
    try { a8(0, a6, v9, a6, f2, 4096, 16, ...Uint16Array); } catch (e) {}
FuzzerInjectionPoint(7);
    return a7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v11 = f5(4096, 4096, Uint16Array);
FuzzerInjectionPoint(10);
f5();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(12);
f5(f2, v11, f2);
FuzzerInjectionPoint(13);