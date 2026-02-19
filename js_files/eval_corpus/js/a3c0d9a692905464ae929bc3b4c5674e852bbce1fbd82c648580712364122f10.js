
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(2);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
    const v2 = v0[v1];
FuzzerInjectionPoint(4);
    Number.parseInt(v2 + v2, v1);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);