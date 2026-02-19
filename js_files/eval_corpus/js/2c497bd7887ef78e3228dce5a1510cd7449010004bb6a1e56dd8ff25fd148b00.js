
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        class C8 {

        }
FuzzerInjectionPoint(5);
        function f9() {
FuzzerInjectionPoint(6);
            const v11 = ([4,-61572,9,1957989437,1073741824,128,-2]).at();
FuzzerInjectionPoint(7);
            Math.log2();
FuzzerInjectionPoint(8);
            const v14 = !v11;
FuzzerInjectionPoint(9);
            +C8;
FuzzerInjectionPoint(10);
            return v14 ?? C8;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        f9();
FuzzerInjectionPoint(13);
        f9();
FuzzerInjectionPoint(14);
        return f9;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f4();
FuzzerInjectionPoint(17);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(18);
    return f0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0(f0, f0, f0);
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
f0();