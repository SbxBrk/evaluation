
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float64Array(1621);
FuzzerInjectionPoint(2);
v3[460] = v3;
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    return -3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v3[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(7);
v3[364] = v3;
FuzzerInjectionPoint(8);
v3.sort();
FuzzerInjectionPoint(9);