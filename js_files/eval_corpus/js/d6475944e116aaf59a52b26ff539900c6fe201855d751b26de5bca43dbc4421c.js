
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Array.fromAsync().then(Uint8Array, Array);
FuzzerInjectionPoint(2);
const v7 = new Uint16Array(256);
FuzzerInjectionPoint(3);
function f8(a9, a10) {
FuzzerInjectionPoint(4);
    return a10;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f11(a12) {
FuzzerInjectionPoint(7);
    const v15 = new SharedArrayBuffer(1205);
FuzzerInjectionPoint(8);
    const v16 = new Uint8Array(v15);
FuzzerInjectionPoint(9);
    return v16;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f8[Symbol.species] = f11;
FuzzerInjectionPoint(12);
v7.constructor = f8;
FuzzerInjectionPoint(13);
v7.slice();
FuzzerInjectionPoint(14);