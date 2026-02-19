
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = [Infinity,2.7332483312086726,8.368747529709364e+307];
FuzzerInjectionPoint(4);
for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(5);
    delete v1[v2];
FuzzerInjectionPoint(6);
    v1[C0] = C0;
FuzzerInjectionPoint(7);
}