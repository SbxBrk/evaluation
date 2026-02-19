
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Array.fromAsync().then(Uint8Array, Array);
FuzzerInjectionPoint(2);
const v7 = new Uint8Array(256);
FuzzerInjectionPoint(3);
function f8(a9, a10) {
FuzzerInjectionPoint(4);
    return a9;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f11(a12) {
FuzzerInjectionPoint(7);
    const v16 = new SharedArrayBuffer(1205, { maxByteLength: 1490570664 });
FuzzerInjectionPoint(8);
    const v18 = new Int8Array(v16);
FuzzerInjectionPoint(9);
    return v18;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f8[Symbol.species] = f11;
FuzzerInjectionPoint(12);
v7.constructor = f8;
FuzzerInjectionPoint(13);
v7.slice();
FuzzerInjectionPoint(14);