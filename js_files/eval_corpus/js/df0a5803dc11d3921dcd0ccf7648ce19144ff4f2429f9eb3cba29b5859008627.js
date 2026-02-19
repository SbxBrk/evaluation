
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = Array(57534);
FuzzerInjectionPoint(2);
v4.fill(-4.672862271021817e+307);
FuzzerInjectionPoint(3);
for (let v6 = 0; v6 < 250; v6++) {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
JSON.stringify(v4, 10);
FuzzerInjectionPoint(6);