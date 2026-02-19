
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = new SharedArrayBuffer(1000, { maxByteLength: 1024 });
FuzzerInjectionPoint(5);
const v8 = new Float64Array(v6);
FuzzerInjectionPoint(6);
class C9 {

}
FuzzerInjectionPoint(8);
try { C9.apply(F0, v8); } catch (e) {}