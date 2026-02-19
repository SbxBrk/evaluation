
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v3 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(4);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(5);
    const v4 = /\p{gc=Nd}/giy;
FuzzerInjectionPoint(6);
    v3.register(C0, v4, v4);
FuzzerInjectionPoint(7);
}