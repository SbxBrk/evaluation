
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    ("p" + v0).toLocaleUpperCase();
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);