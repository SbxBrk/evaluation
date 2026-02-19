
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int32Array(89);
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    return Int32Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f6(a7) {
FuzzerInjectionPoint(6);
    const v12 = new SharedArrayBuffer(1205, { maxByteLength: 1490570664 });
FuzzerInjectionPoint(7);
    const v13 = new Uint16Array(v12);
FuzzerInjectionPoint(8);
    return v13;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4[Symbol.species] = f6;
FuzzerInjectionPoint(11);
v3.constructor = f4;
FuzzerInjectionPoint(12);
v3.slice();
FuzzerInjectionPoint(13);