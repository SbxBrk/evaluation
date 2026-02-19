
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    return C0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f2() {
FuzzerInjectionPoint(7);
    const v3 = `f${f1}symbol`;
FuzzerInjectionPoint(8);
    if (!v3) {
FuzzerInjectionPoint(9);
        C0 = v3;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(12);
    return C0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
function f4(a5, a6) {
FuzzerInjectionPoint(15);
    const v7 = { get: f2 };
FuzzerInjectionPoint(16);
    v7.get();
FuzzerInjectionPoint(17);
    const t15 = v7.get;
FuzzerInjectionPoint(18);
    return t15();
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f4();
FuzzerInjectionPoint(21);
f4();