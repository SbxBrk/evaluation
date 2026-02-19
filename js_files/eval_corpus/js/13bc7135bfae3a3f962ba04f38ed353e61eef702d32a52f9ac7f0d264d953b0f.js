
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -2.2250738585072014e-308;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    return 1073741824 + (v0 + 1073741824);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = f2();
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(9);
f2(v7);
FuzzerInjectionPoint(10);