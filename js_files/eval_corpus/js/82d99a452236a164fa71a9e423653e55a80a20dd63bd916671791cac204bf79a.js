
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v9 = new SharedArrayBuffer(10, { maxByteLength: 3387603160 });
FuzzerInjectionPoint(4);
    const v11 = new Int8Array(v9);
FuzzerInjectionPoint(5);
    const v12 = { ...v11 };
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F0(F0, F0, F0);
FuzzerInjectionPoint(8);