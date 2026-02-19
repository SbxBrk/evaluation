
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int8Array(3);
FuzzerInjectionPoint(2);
function F4(a6, a7) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v12 = new SharedArrayBuffer(1205, { maxByteLength: 389533262 });
FuzzerInjectionPoint(5);
    const v13 = new Int8Array(v12);
FuzzerInjectionPoint(6);
    v13.set(v3);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F4();
FuzzerInjectionPoint(9);