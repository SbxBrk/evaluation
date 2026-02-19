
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
    const t5 = ({ e: C1 }).e;
FuzzerInjectionPoint(7);
    const v7 = new t5();
FuzzerInjectionPoint(8);
    const v8 = v7?.constructor;
FuzzerInjectionPoint(9);
    try { v8(); } catch (e) {}
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();