
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Float32Array(0);
FuzzerInjectionPoint(2);
const v8 = new BigUint64Array(34);
FuzzerInjectionPoint(3);
7 - 7;
FuzzerInjectionPoint(4);
try { new Uint8ClampedArray(v8, 0, Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(5);
const v13 = new Uint8ClampedArray(7);
FuzzerInjectionPoint(6);
v13[6];
FuzzerInjectionPoint(7);
function F15(a17) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
class C18 extends F15 {

}
FuzzerInjectionPoint(12);
const v20 = new Float32Array();
FuzzerInjectionPoint(13);
v20.BYTES_PER_ELEMENT = v20;
FuzzerInjectionPoint(14);
const v23 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(15);
new Float32Array(F15, ...v23, 4096, C18, ...v20);
FuzzerInjectionPoint(16);
let v25 = -36123;
FuzzerInjectionPoint(17);
v25++;
FuzzerInjectionPoint(18);
v25 ??= 4096;