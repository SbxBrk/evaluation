
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int32Array(4);
FuzzerInjectionPoint(2);
function F4(a6, a7, a8) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v10 = new Date();
FuzzerInjectionPoint(5);
    v10.toLocaleDateString(a8);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v12 = new F4();
FuzzerInjectionPoint(8);
const v13 = v12.constructor;
FuzzerInjectionPoint(9);
try { new v13(Uint8Array, v12, v3); } catch (e) {}
FuzzerInjectionPoint(10);