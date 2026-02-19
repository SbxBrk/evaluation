
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(257);
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    return 536870888;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v2[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(6);
v2[134] = v2;
FuzzerInjectionPoint(7);