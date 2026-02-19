
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return -4294967295;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = f0();
FuzzerInjectionPoint(5);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(6);
    const v7 = { f: v2 };
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3(v2, f3, f0);
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(11);
f3(v2, v2, f3);
FuzzerInjectionPoint(12);