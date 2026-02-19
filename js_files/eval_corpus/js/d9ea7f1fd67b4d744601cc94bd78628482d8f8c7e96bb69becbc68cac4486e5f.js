
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array();
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    v2[809];
FuzzerInjectionPoint(4);
    for (const v6 in a4) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return a4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);