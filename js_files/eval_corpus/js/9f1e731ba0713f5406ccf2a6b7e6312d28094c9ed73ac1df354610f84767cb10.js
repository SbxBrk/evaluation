
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(1000);
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    return -1501500608;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v2[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(6);
v2[1] = v2;
FuzzerInjectionPoint(7);
v2.toSorted();
FuzzerInjectionPoint(8);