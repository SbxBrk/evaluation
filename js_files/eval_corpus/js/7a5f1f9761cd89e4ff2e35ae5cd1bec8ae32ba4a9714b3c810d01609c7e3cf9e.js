
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return Math.round(f0);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const t3 = Math.constructor;
FuzzerInjectionPoint(5);
const v8 = t3("flags");
FuzzerInjectionPoint(6);
v8[Symbol.toPrimitive] = f0;
FuzzerInjectionPoint(7);
v8.localeCompare(v8);
FuzzerInjectionPoint(8);