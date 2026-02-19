
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(512);
FuzzerInjectionPoint(2);
const v7 = new ArrayBuffer(473, { maxByteLength: 2147483649 });
FuzzerInjectionPoint(3);
function f8() {
FuzzerInjectionPoint(4);
    return v2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v10 = new Int8Array(v7);
FuzzerInjectionPoint(7);
function f11() {
FuzzerInjectionPoint(8);
    return Uint32Array;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f11[Symbol.species] = f8;
FuzzerInjectionPoint(11);
v10.constructor = f11;
FuzzerInjectionPoint(12);
v10.slice();
FuzzerInjectionPoint(13);