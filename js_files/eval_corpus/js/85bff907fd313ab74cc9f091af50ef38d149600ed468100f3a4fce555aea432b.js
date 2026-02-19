
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
const t0 = 0;
FuzzerInjectionPoint(3);
t0();
FuzzerInjectionPoint(4);
} catch (e) {}
FuzzerInjectionPoint(5);
function F4(a6) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C7 extends F4 {

}
FuzzerInjectionPoint(10);
const v8 = new Float32Array();
FuzzerInjectionPoint(11);
const v10 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(12);
new Float32Array(F4, ...v10, 4096, C7, ...v8);