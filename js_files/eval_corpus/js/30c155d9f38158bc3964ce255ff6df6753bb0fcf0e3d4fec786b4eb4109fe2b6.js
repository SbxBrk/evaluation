
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = 5;
FuzzerInjectionPoint(3);
    v4--;
FuzzerInjectionPoint(4);
    const v6 = new Int16Array(v4);
FuzzerInjectionPoint(5);
    const v11 = new SharedArrayBuffer(125, { maxByteLength: 125 });
FuzzerInjectionPoint(6);
    const v13 = new Uint16Array(v11);
FuzzerInjectionPoint(7);
    v13.set(v6);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v17 = new Uint8Array(255);
FuzzerInjectionPoint(10);
v17.find(f1);
FuzzerInjectionPoint(11);