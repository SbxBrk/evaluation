
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = (32).constructor;
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return 9007199254740992;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v2[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(6);
v2.parseInt(v2, 32);
FuzzerInjectionPoint(7);