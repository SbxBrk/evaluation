
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = -4096n != -4096n;
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    ([] === 204) === v1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f3();
FuzzerInjectionPoint(6);
f3();
FuzzerInjectionPoint(7);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);