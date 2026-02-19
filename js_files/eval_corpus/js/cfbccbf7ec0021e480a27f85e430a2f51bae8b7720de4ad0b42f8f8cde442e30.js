
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int8Array(ArrayBuffer);
FuzzerInjectionPoint(2);
const v8 = new SharedArrayBuffer(2841, { maxByteLength: 2841 });
FuzzerInjectionPoint(3);
const v10 = new Int32Array(v8);
FuzzerInjectionPoint(4);
function f11() {
FuzzerInjectionPoint(5);
    return v10;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f11[Symbol.species] = f11;
FuzzerInjectionPoint(8);
v3.constructor = f11;
FuzzerInjectionPoint(9);
v3.slice();
FuzzerInjectionPoint(10);