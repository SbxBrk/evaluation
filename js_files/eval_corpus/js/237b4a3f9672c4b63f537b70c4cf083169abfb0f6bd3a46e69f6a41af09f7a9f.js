
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(1, { maxByteLength: 4096 });
FuzzerInjectionPoint(2);
const v6 = new Uint8Array(v4);
FuzzerInjectionPoint(3);
function f7(a8) {
FuzzerInjectionPoint(4);
    a8[0] = a8;
FuzzerInjectionPoint(5);
    return a8;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f7(f7);
FuzzerInjectionPoint(8);
f7(v6);
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(10);
f7(v6);
FuzzerInjectionPoint(11);