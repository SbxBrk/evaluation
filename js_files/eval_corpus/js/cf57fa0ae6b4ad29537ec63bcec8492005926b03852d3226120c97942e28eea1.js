
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int8Array(Int8Array);
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    const v10 = new SharedArrayBuffer(125, { maxByteLength: 125 });
FuzzerInjectionPoint(4);
    const v11 = new Int16Array(v10);
FuzzerInjectionPoint(5);
    return v11.set(v1);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v15 = new Uint8Array(255);
FuzzerInjectionPoint(8);
v15.find(f3);
FuzzerInjectionPoint(9);