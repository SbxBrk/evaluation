
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    return `-131369377${887817.6743419173 ^ Int32Array}13634`;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v9 = f1(f1, Int32Array, f1());
FuzzerInjectionPoint(5);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(6);
f1(Int32Array, v9, v9);
FuzzerInjectionPoint(7);