
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return -4096;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Map[Symbol.toPrimitive] = f0;
FuzzerInjectionPoint(5);
const v6 = new Date(f0);
FuzzerInjectionPoint(6);
v6.setYear(Map);
FuzzerInjectionPoint(7);