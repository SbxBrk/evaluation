
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(2);
v2[Symbol] = Date;
FuzzerInjectionPoint(3);
for (let i6 = 0, i7 = 10; i7--, i7;) {
FuzzerInjectionPoint(4);
    gc({});
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);