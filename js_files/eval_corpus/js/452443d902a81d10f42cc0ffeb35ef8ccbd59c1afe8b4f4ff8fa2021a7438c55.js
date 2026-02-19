
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2012;
FuzzerInjectionPoint(2);
let v1 = 10;
FuzzerInjectionPoint(3);
const v2 = v1--;
FuzzerInjectionPoint(4);
function f3(a4) {
FuzzerInjectionPoint(5);
    v0 -= v1;
FuzzerInjectionPoint(6);
    return a4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3(f3);
FuzzerInjectionPoint(9);
f3(v2);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);