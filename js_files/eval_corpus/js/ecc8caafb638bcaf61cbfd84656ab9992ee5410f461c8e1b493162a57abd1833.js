
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(963);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    v2[8] = 887817.6743419173;
FuzzerInjectionPoint(4);
    return 963;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v8 = f3();
FuzzerInjectionPoint(7);
f3();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(9);
f3(v2, v8, 963);
FuzzerInjectionPoint(10);