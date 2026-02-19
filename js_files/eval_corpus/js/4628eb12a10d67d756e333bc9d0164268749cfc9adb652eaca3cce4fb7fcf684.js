
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = new Uint32Array(5);
FuzzerInjectionPoint(3);
    const v11 = new SharedArrayBuffer(125, { maxByteLength: 125 });
FuzzerInjectionPoint(4);
    const v12 = new Uint32Array(v11);
FuzzerInjectionPoint(5);
    return v12.set(v6, 1);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v16 = new Uint8Array(255);
FuzzerInjectionPoint(8);
v16.find(f2);
FuzzerInjectionPoint(9);