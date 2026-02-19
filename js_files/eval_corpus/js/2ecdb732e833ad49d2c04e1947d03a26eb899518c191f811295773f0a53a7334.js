
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = Uint8Array.bind(Uint8Array, Uint8Array);
FuzzerInjectionPoint(3);
    v3.name;
FuzzerInjectionPoint(4);
    Uint32Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(5);
    return v3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
%PrepareFunctionForOptimization(f0);
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);