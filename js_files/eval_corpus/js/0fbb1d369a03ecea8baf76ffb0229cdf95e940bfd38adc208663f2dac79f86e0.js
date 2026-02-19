
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    const v6 = a5 == a4;
FuzzerInjectionPoint(5);
    const t3 = 4;
FuzzerInjectionPoint(6);
    t3.length >>= a5;
FuzzerInjectionPoint(7);
    return C2.valueOf(122092969, v6);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(12);
        const t11 = this.e;
FuzzerInjectionPoint(13);
        t11();
FuzzerInjectionPoint(14);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(15);
    }

    e = f3;

}
FuzzerInjectionPoint(18);
new C9();
FuzzerInjectionPoint(19);
new C9(C9, 122092969);