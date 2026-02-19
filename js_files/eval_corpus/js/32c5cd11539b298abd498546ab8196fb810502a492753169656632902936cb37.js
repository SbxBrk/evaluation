
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(473);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return f3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f4(a5, a6) {
FuzzerInjectionPoint(6);
    const v11 = new SharedArrayBuffer(491, { maxByteLength: 3721665499 });
FuzzerInjectionPoint(7);
    const v13 = new Uint8ClampedArray(v11);
FuzzerInjectionPoint(8);
    return v13;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3[Symbol.species] = f4;
FuzzerInjectionPoint(11);
v2.constructor = f3;
FuzzerInjectionPoint(12);
v2.slice();
FuzzerInjectionPoint(13);