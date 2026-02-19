
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(r{Qa\W)/msg;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    v0.flags ^= 4096;
FuzzerInjectionPoint(4);
    return 4096;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);