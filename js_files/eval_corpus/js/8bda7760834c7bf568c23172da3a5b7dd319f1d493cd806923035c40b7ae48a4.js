
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Array.fromAsync(Array, Uint8Array).then(Uint8Array, Array);
FuzzerInjectionPoint(2);
const v8 = new Int8Array(256);
FuzzerInjectionPoint(3);
function f9(a10, a11) {
FuzzerInjectionPoint(4);
    return a10;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f12(a13) {
FuzzerInjectionPoint(7);
    const v17 = new SharedArrayBuffer(1205, { maxByteLength: 1490570664 });
FuzzerInjectionPoint(8);
    const v18 = new Int8Array(v17);
FuzzerInjectionPoint(9);
    return v18;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f9[Symbol.species] = f12;
FuzzerInjectionPoint(12);
v8.constructor = f9;
FuzzerInjectionPoint(13);
v8.slice();
FuzzerInjectionPoint(14);