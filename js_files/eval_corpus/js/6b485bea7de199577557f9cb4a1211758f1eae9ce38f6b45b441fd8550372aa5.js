
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 3 - 3;
FuzzerInjectionPoint(2);
let v2 = 1e-15;
FuzzerInjectionPoint(3);
function* f3(a4, a5, a6, a7) {
FuzzerInjectionPoint(4);
    v2 = v1;
FuzzerInjectionPoint(5);
    return a6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f3();
FuzzerInjectionPoint(8);
f3(v1, 3, v1, v2);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);