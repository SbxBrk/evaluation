
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v6 = new ArrayBuffer(11, { maxByteLength: 3556 });
FuzzerInjectionPoint(3);
    const v8 = new BigInt64Array(v6);
FuzzerInjectionPoint(4);
    v8.includes(9007199254740992n);
FuzzerInjectionPoint(5);
    return BigInt64Array;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1.call();
FuzzerInjectionPoint(8);