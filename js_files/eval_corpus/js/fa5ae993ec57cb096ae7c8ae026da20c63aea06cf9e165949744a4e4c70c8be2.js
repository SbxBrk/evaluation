
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(2);
FuzzerInjectionPoint(2);
function f4(a5, a6) {
FuzzerInjectionPoint(3);
    const v11 = new SharedArrayBuffer(125, { maxByteLength: 125 });
FuzzerInjectionPoint(4);
    const v12 = new Uint32Array(v11);
FuzzerInjectionPoint(5);
    v12.set(v2);
FuzzerInjectionPoint(6);
    return a6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v15 = new Uint8Array(Uint32Array);
FuzzerInjectionPoint(9);
v15.find(f4);
FuzzerInjectionPoint(10);