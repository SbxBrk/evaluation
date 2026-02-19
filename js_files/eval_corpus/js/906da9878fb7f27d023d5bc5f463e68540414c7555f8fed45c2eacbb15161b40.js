
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [9007199254740990,1000,-4294967296,127,-1476519807,370670014];
FuzzerInjectionPoint(2);
for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
    v1[128 / v1[v2]] -= v1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);