
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-30492,65537,-3];
FuzzerInjectionPoint(2);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C7 {

}
FuzzerInjectionPoint(7);
const v11 = new SharedArrayBuffer(v0, { maxByteLength: 21 });
FuzzerInjectionPoint(8);
const v13 = new Float32Array(v11);
FuzzerInjectionPoint(9);
class C14 extends F1 {

}
FuzzerInjectionPoint(11);
try { C14.apply(C7, v13); } catch (e) {}