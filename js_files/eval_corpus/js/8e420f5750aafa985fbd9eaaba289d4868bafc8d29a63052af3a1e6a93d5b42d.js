
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    function f6() {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f6();
FuzzerInjectionPoint(7);
    f2();
FuzzerInjectionPoint(8);
    Symbol.dispose;
FuzzerInjectionPoint(9);
    const v12 = new Uint8ClampedArray(11);
FuzzerInjectionPoint(10);
    function f13() {
FuzzerInjectionPoint(11);
        const v14 = %WasmStruct();
FuzzerInjectionPoint(12);
        v12.length ||= v14;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f13();
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);