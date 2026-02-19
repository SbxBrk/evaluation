
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = new ArrayBuffer(473, { maxByteLength: 2147483649 });
FuzzerInjectionPoint(5);
const v8 = new Int8Array(v6);
FuzzerInjectionPoint(6);
v8.includes(F0);
FuzzerInjectionPoint(7);