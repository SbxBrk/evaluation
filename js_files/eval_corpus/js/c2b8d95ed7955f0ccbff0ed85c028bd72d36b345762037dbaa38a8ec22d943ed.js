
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
let v3 = [-1450671709,-9007199254740992];
FuzzerInjectionPoint(6);
v0.indexOf(v3--, v3);
FuzzerInjectionPoint(7);