
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        return f2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
        f2 * 23588;
FuzzerInjectionPoint(7);
        const v10 = %WasmStruct();
FuzzerInjectionPoint(8);
        ("string").__proto__;
FuzzerInjectionPoint(9);
        const v13 = new Int16Array();
FuzzerInjectionPoint(10);
        return v13;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f4.d = f4;
FuzzerInjectionPoint(13);
    return f4(f4, f1, f1);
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
FuzzerInjectionPoint(19);