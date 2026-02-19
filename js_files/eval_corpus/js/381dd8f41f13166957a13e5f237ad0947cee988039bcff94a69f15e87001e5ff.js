
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        Int8Array(f1);
FuzzerInjectionPoint(4);
        f1.prototype &= BigInt64Array;
FuzzerInjectionPoint(5);
    } catch(e4) {
FuzzerInjectionPoint(6);
        Uint8ClampedArray.prototype;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v7 = f1();
FuzzerInjectionPoint(11);
const v8 = v7();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(v7);
FuzzerInjectionPoint(13);
v8(v7, f1, f1, f1);
FuzzerInjectionPoint(14);