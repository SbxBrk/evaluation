
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(129);
FuzzerInjectionPoint(2);
Float32Array.callee = Float32Array;
FuzzerInjectionPoint(3);
new Float32Array(8);
FuzzerInjectionPoint(4);
const v8 = Float64Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(5);
new Float64Array(8);
FuzzerInjectionPoint(6);
function F10(a12, a13, a14) {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    const v15 = this?.a;
FuzzerInjectionPoint(9);
    let v16;
FuzzerInjectionPoint(10);
    try { v16 = new v15(8, a14, 8); } catch (e) {}
FuzzerInjectionPoint(11);
    a12 - v16;
FuzzerInjectionPoint(12);
    a13 % a13;
FuzzerInjectionPoint(13);
    v8.e = Float64Array;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v19 = new F10(8, v8, 8);
FuzzerInjectionPoint(16);
v19.b = v19;
FuzzerInjectionPoint(17);
const v20 = new F10(8, 8, 129);
FuzzerInjectionPoint(18);
new F10(8, 8, v20, v2, v20);
FuzzerInjectionPoint(19);
1.0 * 1.0;
FuzzerInjectionPoint(20);
const v27 = ("268435439").constructor;
FuzzerInjectionPoint(21);
try { v27.fromCodePoint("268435439"); } catch (e) {}
FuzzerInjectionPoint(22);
const v29 = new v27(F10);
FuzzerInjectionPoint(23);
const v30 = {};
FuzzerInjectionPoint(24);
v30.c = v29;
FuzzerInjectionPoint(25);
JSON.stringify(v30);
FuzzerInjectionPoint(26);