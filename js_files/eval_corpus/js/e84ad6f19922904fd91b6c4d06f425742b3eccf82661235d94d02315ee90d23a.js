
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Set {

}
FuzzerInjectionPoint(3);
class C2 extends Set {

    valueOf(a4, a5, a6, a7) {
FuzzerInjectionPoint(5);
        super.size;
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v9 = new C2();
FuzzerInjectionPoint(9);
function f10(a11, a12, a13) {
FuzzerInjectionPoint(10);
    let v14;
FuzzerInjectionPoint(11);
    try { v14 = a13.valueOf(C2); } catch (e) {}
FuzzerInjectionPoint(12);
    return v14;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f10(C1, C1, v9);
FuzzerInjectionPoint(15);
f10();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(17);
f10(C1, C1, C1);