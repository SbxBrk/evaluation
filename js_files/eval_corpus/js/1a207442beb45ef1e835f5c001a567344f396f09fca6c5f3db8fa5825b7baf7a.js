
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        return f0;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    let v4 = 256;
FuzzerInjectionPoint(6);
    const v5 = v4--;
FuzzerInjectionPoint(7);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(8);
        const v11 = Math.abs(v4);
FuzzerInjectionPoint(9);
        function f12(a13, a14, a15) {
FuzzerInjectionPoint(10);
            function f16(a17, a18, a19) {
FuzzerInjectionPoint(11);
                return a18(a17, v11);
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            return a8;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        return f12(a2, v11, f0);
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f6();
FuzzerInjectionPoint(18);
    class C23 extends f3 {

    }
FuzzerInjectionPoint(20);
    return v5;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f0(f0, f0(f0, f0));
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(24);
f0();