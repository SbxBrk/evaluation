
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v8 = new ArrayBuffer(255, { maxByteLength: 4294967296 });
FuzzerInjectionPoint(3);
    const v9 = new Int8Array(v8);
FuzzerInjectionPoint(4);
    return v9;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f11(a12) {
FuzzerInjectionPoint(7);
    return f11;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f11[Symbol.species] = f1;
FuzzerInjectionPoint(10);
const v16 = new SharedArrayBuffer(21);
FuzzerInjectionPoint(11);
const v17 = new Uint8ClampedArray(v16);
FuzzerInjectionPoint(12);
v17.constructor = f11;
FuzzerInjectionPoint(13);
v17.slice();
FuzzerInjectionPoint(14);