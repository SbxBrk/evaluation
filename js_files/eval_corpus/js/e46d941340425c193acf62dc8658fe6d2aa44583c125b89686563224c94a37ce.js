
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = (4294967296).toString();
FuzzerInjectionPoint(3);
    const v6 = new ArrayBuffer(11, { maxByteLength: v2 });
FuzzerInjectionPoint(4);
    const v8 = new BigInt64Array(v6);
FuzzerInjectionPoint(5);
    return v8.fill(v2);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0.call();
FuzzerInjectionPoint(8);