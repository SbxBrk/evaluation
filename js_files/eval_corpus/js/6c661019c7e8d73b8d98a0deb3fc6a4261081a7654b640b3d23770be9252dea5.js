
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return 4294967296;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = new Float32Array(5);
FuzzerInjectionPoint(5);
v4.toString = f2;
FuzzerInjectionPoint(6);
v4[3] = v4;
FuzzerInjectionPoint(7);
const v9 = new SharedArrayBuffer(125, { maxByteLength: 125 });
FuzzerInjectionPoint(8);
const v11 = new Uint16Array(v9);
FuzzerInjectionPoint(9);
v11.set(v4);
FuzzerInjectionPoint(10);