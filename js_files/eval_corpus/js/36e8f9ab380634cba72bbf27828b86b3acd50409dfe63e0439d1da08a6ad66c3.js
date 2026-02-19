
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [Infinity,2.7332483312086726,8.368747529709364e+307];
FuzzerInjectionPoint(2);
for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
    delete v1[v2];
FuzzerInjectionPoint(4);
    v1[256] = 256;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);