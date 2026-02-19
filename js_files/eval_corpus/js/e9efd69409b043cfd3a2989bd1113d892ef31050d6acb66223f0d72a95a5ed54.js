
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    const v2 = JSON.stringify(JSON);
FuzzerInjectionPoint(3);
    JSON[1] = v2;
FuzzerInjectionPoint(4);
    JSON.parse(v2);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);