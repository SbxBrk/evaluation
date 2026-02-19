
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = (1).toLocaleString();
FuzzerInjectionPoint(2);
for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
    const v5 = Array(22772);
FuzzerInjectionPoint(4);
    v5[5] = v2;
FuzzerInjectionPoint(5);
    v1[v5];
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);