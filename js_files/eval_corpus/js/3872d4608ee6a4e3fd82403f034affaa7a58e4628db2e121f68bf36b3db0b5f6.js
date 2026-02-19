
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C4 {

}
FuzzerInjectionPoint(6);
function f5(a6, a7) {
FuzzerInjectionPoint(7);
    f0 * f0;
FuzzerInjectionPoint(8);
    const v10 = (13n).constructor;
FuzzerInjectionPoint(9);
    try { v10.asUintN(); } catch (e) {}
FuzzerInjectionPoint(10);
    const v13 = a6.toString()[2];
FuzzerInjectionPoint(11);
    v13 == v13;
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f5(C4);
FuzzerInjectionPoint(15);
class C16 {

    constructor(a18, a19) {
FuzzerInjectionPoint(17);
        this.e(Int8Array);
FuzzerInjectionPoint(18);
        %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(19);
        f5(this);
FuzzerInjectionPoint(20);
    }

    e = f5;

}
FuzzerInjectionPoint(23);
new C16(f0, Int8Array);