
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v5 = new Float64Array(5);
FuzzerInjectionPoint(3);
    const v10 = new SharedArrayBuffer(125, { maxByteLength: 125 });
FuzzerInjectionPoint(4);
    const v12 = new Uint16Array(v10);
FuzzerInjectionPoint(5);
    return v12.set(v5);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v16 = new Uint8Array(255);
FuzzerInjectionPoint(8);
v16.find(f0);
FuzzerInjectionPoint(9);