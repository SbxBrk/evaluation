
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
class C2 {

}
FuzzerInjectionPoint(6);
function f3(a4, a5) {
FuzzerInjectionPoint(7);
    a5.d = a5;
FuzzerInjectionPoint(8);
    a5[16];
FuzzerInjectionPoint(9);
    return v1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v7 = f3(C2, C2);
FuzzerInjectionPoint(12);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(14);
        f3(this, v7);
FuzzerInjectionPoint(15);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(16);
        f3(this, v7);
FuzzerInjectionPoint(17);
    }

}
FuzzerInjectionPoint(19);
new C8(C0, v7);