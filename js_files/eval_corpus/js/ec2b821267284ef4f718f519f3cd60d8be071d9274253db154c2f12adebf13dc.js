
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    d8.getExtrasBindingObject(f0, d8, d8).setContinuationPreservedEmbedderData(20);
FuzzerInjectionPoint(3);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = f0();
FuzzerInjectionPoint(8);
v9(v9, f0, v9);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);