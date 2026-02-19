
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1e-15;
FuzzerInjectionPoint(2);
let v1 = 0.1448691127490499;
FuzzerInjectionPoint(3);
const v2 = v1--;
FuzzerInjectionPoint(4);
function* f3(a4, a5, a6, a7) {
FuzzerInjectionPoint(5);
    v0 = v1;
FuzzerInjectionPoint(6);
    return a4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3(v1, v0, v1, v2);
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);