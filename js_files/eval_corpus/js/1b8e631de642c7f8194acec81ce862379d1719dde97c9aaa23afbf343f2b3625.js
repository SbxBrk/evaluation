
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    a4[16];
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2(v1, C0);
FuzzerInjectionPoint(8);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(10);
        f2(a9, v1);
FuzzerInjectionPoint(11);
        %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(12);
        f2(a9, v1);
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
new C7();