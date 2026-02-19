
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(254);
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    for (const v5 of v2) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return Int32Array;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f3();
FuzzerInjectionPoint(8);
f3(f3);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
f3(v2);
FuzzerInjectionPoint(11);