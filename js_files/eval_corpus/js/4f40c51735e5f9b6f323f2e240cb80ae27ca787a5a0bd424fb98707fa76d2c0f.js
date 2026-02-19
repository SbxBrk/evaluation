
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
const t0 = 0;
FuzzerInjectionPoint(3);
t0(0);
FuzzerInjectionPoint(4);
} catch (e) {}
FuzzerInjectionPoint(5);
const v3 = new Float32Array(0);
FuzzerInjectionPoint(6);
v3.buffer;
FuzzerInjectionPoint(7);
for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function F6(a8) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v11 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(13);
new Float32Array(F6, ...v11, 4096);
FuzzerInjectionPoint(14);