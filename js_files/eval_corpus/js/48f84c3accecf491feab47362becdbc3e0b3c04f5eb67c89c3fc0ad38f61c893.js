
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 10; v0++) {
FuzzerInjectionPoint(2);
    const v3 = Array(22772);
FuzzerInjectionPoint(3);
    v3[34] = v0;
FuzzerInjectionPoint(4);
    const v4 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(5);
    const v5 = { [v3]: v4 };
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);