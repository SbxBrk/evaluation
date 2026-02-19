
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 extends F0 {

}
FuzzerInjectionPoint(6);
function F4() {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v9 = new SharedArrayBuffer(6, { maxByteLength: 1024 });
FuzzerInjectionPoint(10);
const v11 = new Float64Array(v9);
FuzzerInjectionPoint(11);
try { C2.apply(F4, v11); } catch (e) {}