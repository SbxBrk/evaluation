
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int8Array(194);
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    v3[1] /= 2;
FuzzerInjectionPoint(4);
    return f4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = f4();
FuzzerInjectionPoint(7);
f4();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(v5);
FuzzerInjectionPoint(9);
v5();
FuzzerInjectionPoint(10);