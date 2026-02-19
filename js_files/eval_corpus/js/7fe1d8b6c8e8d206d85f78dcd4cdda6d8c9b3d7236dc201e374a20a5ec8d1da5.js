
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float64Array(5);
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    return -9223372036854775808;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v3[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(6);
v3[3] = v3;
FuzzerInjectionPoint(7);
const v12 = new SharedArrayBuffer(125, { maxByteLength: 125 });
FuzzerInjectionPoint(8);
const v14 = new Uint16Array(v12);
FuzzerInjectionPoint(9);
v14.set(v3);
FuzzerInjectionPoint(10);