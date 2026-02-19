
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
f2();
FuzzerInjectionPoint(4);
f2();
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    Array.isArray();
FuzzerInjectionPoint(7);
    Array().push(f2);
FuzzerInjectionPoint(8);
    return f6;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = f6();
FuzzerInjectionPoint(11);
v11();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(v11);
FuzzerInjectionPoint(13);
f6();
FuzzerInjectionPoint(14);