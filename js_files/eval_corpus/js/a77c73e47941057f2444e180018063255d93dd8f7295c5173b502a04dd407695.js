
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = d8.getExtrasBindingObject(f0, f0, d8, d8, f0).getContinuationPreservedEmbedderData();
FuzzerInjectionPoint(3);
    v3 ^ v3;
FuzzerInjectionPoint(4);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
        return v3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const t8 = f0();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(t8());
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);