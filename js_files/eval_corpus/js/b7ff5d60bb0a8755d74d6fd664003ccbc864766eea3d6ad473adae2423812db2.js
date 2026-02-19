
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(89);
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    const v9 = new SharedArrayBuffer(1205, { maxByteLength: 1490570664 });
FuzzerInjectionPoint(4);
    const v11 = new Int8Array(v9);
FuzzerInjectionPoint(5);
    return v11;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f3[Symbol.species] = f3;
FuzzerInjectionPoint(8);
v2.constructor = f3;
FuzzerInjectionPoint(9);
v2.slice();
FuzzerInjectionPoint(10);