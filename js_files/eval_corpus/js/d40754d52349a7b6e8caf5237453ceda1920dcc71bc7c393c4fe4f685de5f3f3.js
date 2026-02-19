
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 1024 - 1024;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return (({ a: -4294967295 }).a ** -4294967295) >>> v1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f2();
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);