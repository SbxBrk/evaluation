
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C3 extends F0 {

}
FuzzerInjectionPoint(6);
const v5 = new Float32Array();
FuzzerInjectionPoint(7);
const v8 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(8);
new Float32Array(F0, ...v8, 4096, C3, ...v5);
FuzzerInjectionPoint(9);
let v10 = -36123;
FuzzerInjectionPoint(10);
v10 ??= 4096;