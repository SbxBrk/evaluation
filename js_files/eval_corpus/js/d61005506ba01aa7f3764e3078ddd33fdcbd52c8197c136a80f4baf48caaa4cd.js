
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 4096;
FuzzerInjectionPoint(2);
function F2(a4) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = new Uint8ClampedArray(54109);
FuzzerInjectionPoint(6);
new F2(F2, ...v7, 4096);
FuzzerInjectionPoint(7);
v0--;
FuzzerInjectionPoint(8);