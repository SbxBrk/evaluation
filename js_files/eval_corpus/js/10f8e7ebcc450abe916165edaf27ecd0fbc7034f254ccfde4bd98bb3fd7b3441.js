
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

}
FuzzerInjectionPoint(5);
function f2(a3, a4) {
FuzzerInjectionPoint(6);
    const v5 = { e: C1 };
FuzzerInjectionPoint(7);
    const v6 = v5.e;
FuzzerInjectionPoint(8);
    new v6(a3, v5, v6, C0);
FuzzerInjectionPoint(9);
    return a4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function f8() {
FuzzerInjectionPoint(12);
    return f2(C1, C1);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f8();
FuzzerInjectionPoint(15);
f8();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(17);
f8();