
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v6;
FuzzerInjectionPoint(2);
try {
FuzzerInjectionPoint(3);
const t0 = 7;
FuzzerInjectionPoint(4);
v6 = t0(0, 34);
FuzzerInjectionPoint(5);
} catch (e) {}
FuzzerInjectionPoint(6);
try { Uint8ClampedArray(v6, Uint8ClampedArray, -6); } catch (e) {}
FuzzerInjectionPoint(7);
function F8(a10) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
let v11 = Float32Array[4];
FuzzerInjectionPoint(11);
v11 *= Float32Array;
FuzzerInjectionPoint(12);
F8 &= Uint8ClampedArray;
FuzzerInjectionPoint(13);
const v13 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(14);
new Float32Array(F8, ...v13, 4096);
FuzzerInjectionPoint(15);