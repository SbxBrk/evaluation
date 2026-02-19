
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v2 in "description") {
FuzzerInjectionPoint(2);
    const v3 = ("28417").__proto__;
FuzzerInjectionPoint(3);
    v3[v2] &= v3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.preventExtensions(("pop").__proto__);
FuzzerInjectionPoint(6);