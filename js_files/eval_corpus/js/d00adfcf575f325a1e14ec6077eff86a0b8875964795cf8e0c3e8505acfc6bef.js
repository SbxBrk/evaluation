
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = new ArrayBuffer(ArrayBuffer, ArrayBuffer);
FuzzerInjectionPoint(5);
const v6 = new DataView(v4);
FuzzerInjectionPoint(6);
try { v6.setBigInt64(F0, "0o5"); } catch (e) {}
FuzzerInjectionPoint(7);