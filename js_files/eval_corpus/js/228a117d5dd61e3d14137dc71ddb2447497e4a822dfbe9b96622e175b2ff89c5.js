
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

}
FuzzerInjectionPoint(5);
class C2 extends C1 {

}
FuzzerInjectionPoint(7);
function f3() {
FuzzerInjectionPoint(8);
    const v5 = C2 && 4;
FuzzerInjectionPoint(9);
    const v6 = ++C2;
FuzzerInjectionPoint(10);
    [v5];
FuzzerInjectionPoint(11);
    const v8 = {};
FuzzerInjectionPoint(12);
    try { v8(); } catch (e) {}
FuzzerInjectionPoint(13);
    return v6 / v6;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(18);
f3();