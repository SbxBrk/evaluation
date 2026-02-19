
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    return Uint8Array;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f6(a7) {
FuzzerInjectionPoint(5);
    const v11 = new SharedArrayBuffer(1205, { maxByteLength: 1490570664 });
FuzzerInjectionPoint(6);
    const v12 = new Uint8Array(v11);
FuzzerInjectionPoint(7);
    return v12;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3[Symbol.species] = f6;
FuzzerInjectionPoint(10);
const v16 = new Int16Array(89);
FuzzerInjectionPoint(11);
v16.constructor = f3;
FuzzerInjectionPoint(12);
v16.slice();
FuzzerInjectionPoint(13);