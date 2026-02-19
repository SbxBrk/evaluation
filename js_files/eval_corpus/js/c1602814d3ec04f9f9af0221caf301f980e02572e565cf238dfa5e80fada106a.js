
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v6 = new ArrayBuffer(137, { maxByteLength: 3556 });
FuzzerInjectionPoint(4);
    const v8 = new BigInt64Array(v6);
FuzzerInjectionPoint(5);
    v8.reverse();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F1();
FuzzerInjectionPoint(8);