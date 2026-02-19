
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(8, { maxByteLength: 257 });
FuzzerInjectionPoint(2);
const v6 = new Float32Array(v4);
FuzzerInjectionPoint(3);
function f7(a8, a9) {
FuzzerInjectionPoint(4);
    return 4294967296;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v6[Symbol.toPrimitive] = f7;
FuzzerInjectionPoint(7);
v6[1] = v6;
FuzzerInjectionPoint(8);
const v17 = new ArrayBuffer(7, { maxByteLength: 16 });
FuzzerInjectionPoint(9);
const v19 = new Uint8Array(v17);
FuzzerInjectionPoint(10);
v19.set(v6);
FuzzerInjectionPoint(11);