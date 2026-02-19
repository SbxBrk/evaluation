
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = new Int16Array(45);
FuzzerInjectionPoint(3);
    const v10 = new SharedArrayBuffer(125, { maxByteLength: 125 });
FuzzerInjectionPoint(4);
    const v11 = new Int16Array(v10);
FuzzerInjectionPoint(5);
    v11.set(v5);
FuzzerInjectionPoint(6);
    return f2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v15 = new Uint8Array(255);
FuzzerInjectionPoint(9);
v15.find(f2);
FuzzerInjectionPoint(10);