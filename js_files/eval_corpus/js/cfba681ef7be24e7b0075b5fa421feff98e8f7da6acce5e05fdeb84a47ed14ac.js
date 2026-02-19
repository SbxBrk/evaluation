
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [Infinity,2.7332483312086726,8.368747529709364e+307];
FuzzerInjectionPoint(2);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
    delete v0[v1];
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
for (const v3 in v0) {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);