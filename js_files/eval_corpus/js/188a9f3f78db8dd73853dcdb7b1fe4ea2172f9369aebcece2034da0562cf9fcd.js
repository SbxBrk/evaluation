
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return { ..."h", c: 1000000.0 };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Float32Array[Symbol.iterator] = f0;
FuzzerInjectionPoint(5);
function f8() {
FuzzerInjectionPoint(6);
    try {
FuzzerInjectionPoint(7);
    const t0 = 268435439;
FuzzerInjectionPoint(8);
    t0(268435439, 268435439, DataView, ...Float32Array, 268435439);
FuzzerInjectionPoint(9);
    } catch (e) {}
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f8();
FuzzerInjectionPoint(13);
f8();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(15);
f8();
FuzzerInjectionPoint(16);