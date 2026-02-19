
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
new C0();
FuzzerInjectionPoint(4);
class C2 {

}
FuzzerInjectionPoint(6);
function f3(a4, a5) {
FuzzerInjectionPoint(7);
    a5[16];
FuzzerInjectionPoint(8);
    return {};
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v8 = f3(C2, C2);
FuzzerInjectionPoint(11);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(13);
        f3(this, v8);
FuzzerInjectionPoint(14);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(15);
        f3(this, v8);
FuzzerInjectionPoint(16);
    }

}
FuzzerInjectionPoint(18);
new C9();