
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = -0;
FuzzerInjectionPoint(2);
const v4 = new Float32Array(2);
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    return v1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v4[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(7);
v4[1] = v4;
FuzzerInjectionPoint(8);
v4.toSorted();
FuzzerInjectionPoint(9);