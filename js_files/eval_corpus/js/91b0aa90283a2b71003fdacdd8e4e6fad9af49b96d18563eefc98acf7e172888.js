
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(255);
FuzzerInjectionPoint(2);
function F3(a5, a6) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v11 = new SharedArrayBuffer(1205, { maxByteLength: 389533262 });
FuzzerInjectionPoint(5);
    const v12 = new Int8Array(v11);
FuzzerInjectionPoint(6);
    v12.set(v2);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F3();
FuzzerInjectionPoint(9);