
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
    if (C0 <= C0) {
FuzzerInjectionPoint(8);
        typeof f2;
FuzzerInjectionPoint(9);
    } else {
FuzzerInjectionPoint(10);
        const v8 = %WasmStruct();
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();