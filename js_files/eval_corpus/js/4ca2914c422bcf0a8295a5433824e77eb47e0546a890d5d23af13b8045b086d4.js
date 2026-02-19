
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C4 extends F0 {

}
FuzzerInjectionPoint(6);
const v13 = new SharedArrayBuffer(9, { maxByteLength: 1024 });
FuzzerInjectionPoint(7);
const v14 = new Uint8ClampedArray(v13);
FuzzerInjectionPoint(8);
const t7 = v14.constructor;
FuzzerInjectionPoint(9);
new t7(v14);
FuzzerInjectionPoint(10);
Math - Math;