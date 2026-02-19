
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [f0];
FuzzerInjectionPoint(5);
v2[Symbol.toPrimitive] = f0;
FuzzerInjectionPoint(6);
v2.valueOf = f0;
FuzzerInjectionPoint(7);
for (const v5 in v2) {
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);