
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new ArrayBuffer();
FuzzerInjectionPoint(2);
const v3 = new DataView(v1);
FuzzerInjectionPoint(3);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
    return { value: v3 };
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f4(f4(v1, f4, DataView), f4, ArrayBuffer);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(8);
f4();
FuzzerInjectionPoint(9);