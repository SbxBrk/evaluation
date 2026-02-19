
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 4294967296;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    const v7 = new Float64Array(5);
FuzzerInjectionPoint(6);
    v7.toString = f1;
FuzzerInjectionPoint(7);
    v7[3] = v7;
FuzzerInjectionPoint(8);
    const v12 = new SharedArrayBuffer(125, { maxByteLength: 125 });
FuzzerInjectionPoint(9);
    const v14 = new Uint16Array(v12);
FuzzerInjectionPoint(10);
    v14.set(v7);
FuzzerInjectionPoint(11);
    return f2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v18 = new Uint8Array(255);
FuzzerInjectionPoint(14);
v18.find(f2);
FuzzerInjectionPoint(15);