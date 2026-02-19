
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(2);
try { v2.unregister(); } catch (e) {}
FuzzerInjectionPoint(3);
for (const v5 of "execution") {
FuzzerInjectionPoint(4);
    gc("async");
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);