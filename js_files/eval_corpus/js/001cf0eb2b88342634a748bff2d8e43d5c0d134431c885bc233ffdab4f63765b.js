
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v10 = new SharedArrayBuffer(4096, { maxByteLength: 268435441 });
FuzzerInjectionPoint(4);
    const v12 = new BigUint64Array(v10);
FuzzerInjectionPoint(5);
    v12.indexOf(-8n);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F1();
FuzzerInjectionPoint(8);