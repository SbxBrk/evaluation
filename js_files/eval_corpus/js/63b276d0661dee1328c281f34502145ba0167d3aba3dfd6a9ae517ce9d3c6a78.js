
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -65535;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f5() {
FuzzerInjectionPoint(6);
    try { Array(v0); } catch (e) {}
FuzzerInjectionPoint(7);
    Array.isArray(f2);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f5();
FuzzerInjectionPoint(10);
f5();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(12);
f5();
FuzzerInjectionPoint(13);