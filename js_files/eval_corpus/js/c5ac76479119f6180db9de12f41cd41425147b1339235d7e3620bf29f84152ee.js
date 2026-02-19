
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
        return a3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v6 = new f2(f2, C0, f2);
FuzzerInjectionPoint(8);
    v6.d = v6;
FuzzerInjectionPoint(9);
    if (C0 <= C0) {
FuzzerInjectionPoint(10);
        typeof f2;
FuzzerInjectionPoint(11);
    } else {
FuzzerInjectionPoint(12);
        const v9 = %WasmStruct();
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();