
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
        return f1;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    class C6 {

    }
FuzzerInjectionPoint(9);
    try { C6.apply(C0, C0, C0, f2, f2); } catch (e) {}
FuzzerInjectionPoint(10);
    if (C0 <= C0) {
FuzzerInjectionPoint(11);
        typeof f2;
FuzzerInjectionPoint(12);
    } else {
FuzzerInjectionPoint(13);
        const v10 = %WasmStruct();
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return C6;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(20);
f1();