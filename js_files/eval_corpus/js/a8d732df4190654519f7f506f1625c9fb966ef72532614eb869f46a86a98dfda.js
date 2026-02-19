
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = new Int16Array(5);
FuzzerInjectionPoint(3);
    const v10 = new SharedArrayBuffer(125, { maxByteLength: 125 });
FuzzerInjectionPoint(4);
    const v11 = new Int16Array(v10);
FuzzerInjectionPoint(5);
    v11.set(v5, 5);
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v15 = new Uint8Array(255);
FuzzerInjectionPoint(9);
v15.find(f1);
FuzzerInjectionPoint(10);