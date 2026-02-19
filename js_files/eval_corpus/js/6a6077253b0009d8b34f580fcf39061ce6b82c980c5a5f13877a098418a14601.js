
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        const v9 = new BigInt64Array(a6, a3);
FuzzerInjectionPoint(4);
        function f10() {
FuzzerInjectionPoint(5);
            v9.with(a6, a3);
FuzzerInjectionPoint(6);
            return f0;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        const v14 = new Float64Array();
FuzzerInjectionPoint(9);
        ("o").indexOf(v9, v14.byteLength);
FuzzerInjectionPoint(10);
        return f0;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f4();
FuzzerInjectionPoint(13);
    f4();
FuzzerInjectionPoint(14);
    return f4;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0(f0, f0, f0);
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);