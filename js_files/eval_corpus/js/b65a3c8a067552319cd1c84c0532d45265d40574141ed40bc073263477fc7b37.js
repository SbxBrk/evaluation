
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v1 of "536870887") {
FuzzerInjectionPoint(2);
    let v4;
FuzzerInjectionPoint(3);
    try { v4 = ("async").small("async", "async"); } catch (e) {}
FuzzerInjectionPoint(4);
    v4[15];
FuzzerInjectionPoint(5);
    gc({});
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);