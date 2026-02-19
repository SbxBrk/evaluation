
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2147483647;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    return Number.isSafeInteger(v0);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2(f2);
FuzzerInjectionPoint(7);
f2(f2);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(9);
f2(f2);
FuzzerInjectionPoint(10);