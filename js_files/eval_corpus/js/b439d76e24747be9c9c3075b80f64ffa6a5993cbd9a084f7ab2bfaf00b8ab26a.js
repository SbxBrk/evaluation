
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function F1(a3, a4) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = new ArrayBuffer(129, { maxByteLength: 256 });
FuzzerInjectionPoint(7);
const v11 = new Uint16Array(v9, C0, F1);
FuzzerInjectionPoint(8);
class C13 {

}
FuzzerInjectionPoint(10);
try { C13.apply(Array, v11); } catch (e) {}