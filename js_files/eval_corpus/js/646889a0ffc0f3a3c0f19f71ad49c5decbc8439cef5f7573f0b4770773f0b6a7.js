
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 4;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return v1 |= -2147483648;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f2();
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);