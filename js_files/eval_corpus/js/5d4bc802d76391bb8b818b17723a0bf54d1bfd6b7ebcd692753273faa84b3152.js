
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return 7 !== 7;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = f0();
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    return -0.0 != v3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f4();
FuzzerInjectionPoint(9);
f4();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);