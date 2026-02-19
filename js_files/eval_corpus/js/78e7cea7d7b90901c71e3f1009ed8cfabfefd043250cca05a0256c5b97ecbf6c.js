
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        return a1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
        const v9 = Math.abs(f3);
FuzzerInjectionPoint(7);
        function f10(a11, a12, a13) {
FuzzerInjectionPoint(8);
            function f14(a15, a16, a17) {
FuzzerInjectionPoint(9);
                a16(a15, v9);
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            return a5;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        return f10();
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f4(f0, a2, f0);
FuzzerInjectionPoint(16);
    class C21 extends f3 {

    }
FuzzerInjectionPoint(18);
    return a1;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(23);
f0(f0, f0);