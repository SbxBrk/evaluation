
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /CtDR/msg;
FuzzerInjectionPoint(2);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
    v0[("p").toLocaleUpperCase()] = v1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);