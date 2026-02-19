
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Float32Array(Float64Array);
FuzzerInjectionPoint(2);
function f5() {
FuzzerInjectionPoint(3);
    return -4294967295;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v4.valueOf = f5;
FuzzerInjectionPoint(6);
v4[2] = v4;
FuzzerInjectionPoint(7);
v4.constructor = Int8Array;
FuzzerInjectionPoint(8);
v4.slice();
FuzzerInjectionPoint(9);