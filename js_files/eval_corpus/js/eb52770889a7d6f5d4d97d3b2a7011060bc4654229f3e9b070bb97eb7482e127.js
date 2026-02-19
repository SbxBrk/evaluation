
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -63446 < ({ a: -4294967295 }).a;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f1();
FuzzerInjectionPoint(5);
f1();
FuzzerInjectionPoint(6);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);