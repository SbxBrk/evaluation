
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array(Float32Array);
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    return -9223372036854775808;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v3[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(6);
v3[2] = v3;
FuzzerInjectionPoint(7);
v3.constructor = Int8Array;
FuzzerInjectionPoint(8);
v3.slice();
FuzzerInjectionPoint(9);