
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v5 = new ArrayBuffer(11, { maxByteLength: 3556 });
FuzzerInjectionPoint(3);
    const v7 = new BigInt64Array(v5);
FuzzerInjectionPoint(4);
    v7.fill(v7);
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0.call();
FuzzerInjectionPoint(8);