
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.220446049250313e-16];
FuzzerInjectionPoint(2);
const v4 = new Int32Array(2257);
FuzzerInjectionPoint(3);
for (const v5 of v4) {
FuzzerInjectionPoint(4);
    try { v0.flatMap(); } catch (e) {}
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v4.b = -1.0693571138154426e+307;
FuzzerInjectionPoint(7);