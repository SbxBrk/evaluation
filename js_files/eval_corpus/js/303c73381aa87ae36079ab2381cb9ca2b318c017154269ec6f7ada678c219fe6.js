
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(8, { maxByteLength: 257 });
FuzzerInjectionPoint(2);
const v7 = new Float32Array(v5);
FuzzerInjectionPoint(3);
function f8(a9, a10) {
FuzzerInjectionPoint(4);
    return -9007199254740991;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v7[Symbol.toPrimitive] = f8;
FuzzerInjectionPoint(7);
v7[1] = v7;
FuzzerInjectionPoint(8);
const v17 = new ArrayBuffer(7, { maxByteLength: 16 });
FuzzerInjectionPoint(9);
const v19 = new Uint8Array(v17);
FuzzerInjectionPoint(10);
v19.set(v7);
FuzzerInjectionPoint(11);