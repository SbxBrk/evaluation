
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -4294967296;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = new Float64Array(256);
FuzzerInjectionPoint(5);
v4[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(6);
v4[231] = v4;
FuzzerInjectionPoint(7);
const v11 = new SharedArrayBuffer(2938, { maxByteLength: 1179478500 });
FuzzerInjectionPoint(8);
const v13 = new Uint8Array(v11);
FuzzerInjectionPoint(9);
v13.set(v4);
FuzzerInjectionPoint(10);