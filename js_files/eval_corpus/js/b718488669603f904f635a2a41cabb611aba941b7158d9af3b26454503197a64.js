
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new Float64Array(5);
FuzzerInjectionPoint(2);
function f6(a7) {
FuzzerInjectionPoint(3);
    return -9223372036854775808;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v5[Symbol.toPrimitive] = f6;
FuzzerInjectionPoint(6);
v5[3] = v5;
FuzzerInjectionPoint(7);
const v13 = new SharedArrayBuffer(125, { maxByteLength: 65535 });
FuzzerInjectionPoint(8);
const v14 = new Uint32Array(v13);
FuzzerInjectionPoint(9);
v14.set(v5);
FuzzerInjectionPoint(10);