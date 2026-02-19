
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = 5;
FuzzerInjectionPoint(3);
    v4--;
FuzzerInjectionPoint(4);
    v4--;
FuzzerInjectionPoint(5);
    const v7 = new Int16Array(v4);
FuzzerInjectionPoint(6);
    const v12 = new SharedArrayBuffer(125, { maxByteLength: 125 });
FuzzerInjectionPoint(7);
    const v14 = new Uint16Array(v12);
FuzzerInjectionPoint(8);
    v14.set(v7);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v18 = new Uint8Array(255);
FuzzerInjectionPoint(11);
v18.find(f1);
FuzzerInjectionPoint(12);