
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /Ea(?!bbb|bb)c(x)(x)(x)(x)(x)(x)(x)(x)(x)(x)\10/usgi;
FuzzerInjectionPoint(2);
class C1 {

    [v0];

}
FuzzerInjectionPoint(5);
gc();
FuzzerInjectionPoint(6);
new C1();