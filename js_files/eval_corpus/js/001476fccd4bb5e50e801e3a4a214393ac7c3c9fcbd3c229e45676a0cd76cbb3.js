
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array.fromAsync(Array, Float64Array);
FuzzerInjectionPoint(2);
v3.then(Uint8Array, Array);
FuzzerInjectionPoint(3);
const v7 = new Float64Array(256);
FuzzerInjectionPoint(4);
function f8(a9, a10) {
FuzzerInjectionPoint(5);
    return v3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f11(a12) {
FuzzerInjectionPoint(8);
    const v17 = new SharedArrayBuffer(1205, { maxByteLength: 389533262 });
FuzzerInjectionPoint(9);
    const v19 = new Int8Array(v17);
FuzzerInjectionPoint(10);
    return v19;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f8[Symbol.species] = f11;
FuzzerInjectionPoint(13);
v7.constructor = f8;
FuzzerInjectionPoint(14);
v7.slice();
FuzzerInjectionPoint(15);