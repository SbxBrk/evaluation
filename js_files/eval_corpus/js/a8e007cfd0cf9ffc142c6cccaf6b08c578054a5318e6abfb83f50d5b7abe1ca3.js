
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(16);
FuzzerInjectionPoint(2);
function f5() {
FuzzerInjectionPoint(3);
    const v7 = new Uint32Array(151);
FuzzerInjectionPoint(4);
    v7[8];
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new Int8Array(v2);
FuzzerInjectionPoint(7);
f5();
FuzzerInjectionPoint(8);
f5();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(10);
f5();
FuzzerInjectionPoint(11);