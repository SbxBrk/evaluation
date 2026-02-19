
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = -4096n <= -4096n;
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    (-4096n === 204) === v1;
FuzzerInjectionPoint(4);
    return 204;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f3(f3, -4096n, v1);
FuzzerInjectionPoint(7);
f3();
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);