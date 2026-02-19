
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(194);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    v2[1] /= 194;
FuzzerInjectionPoint(4);
    return f3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v4 = f3();
FuzzerInjectionPoint(7);
v4();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(v4);
FuzzerInjectionPoint(9);
v4();
FuzzerInjectionPoint(10);