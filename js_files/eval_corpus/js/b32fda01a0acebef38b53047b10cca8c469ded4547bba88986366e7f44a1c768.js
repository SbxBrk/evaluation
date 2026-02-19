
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
    const t6 = v5?.e;
FuzzerInjectionPoint(8);
    new t6();
FuzzerInjectionPoint(9);
    v5 ?? v5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
const v10 = f2();
FuzzerInjectionPoint(13);
v10 ?? v10;
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(15);
f2();