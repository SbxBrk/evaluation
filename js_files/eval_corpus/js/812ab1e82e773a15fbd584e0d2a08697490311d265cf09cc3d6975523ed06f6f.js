
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    d8.getExtrasBindingObject().getContinuationPreservedEmbedderData();
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f7() {
FuzzerInjectionPoint(5);
    const v8 = [536870912,4];
FuzzerInjectionPoint(6);
    f0();
FuzzerInjectionPoint(7);
    f0();
FuzzerInjectionPoint(8);
    BigInt64Array[BigInt64Array] ??= v8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f7();
FuzzerInjectionPoint(11);
f7();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(13);
f7();
FuzzerInjectionPoint(14);