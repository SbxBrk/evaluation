
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-934948728,7,-57172,-1,22956,-4,268435439,13];
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
C1[7] = C1;
FuzzerInjectionPoint(5);
function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(6);
    const v7 = { f: v0 };
FuzzerInjectionPoint(7);
    return a6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2(C1, v0, f2, v0);
FuzzerInjectionPoint(10);
class C9 extends f2 {

    static {
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
gc();

new C9();