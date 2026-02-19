
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
        class C6 {

        }
FuzzerInjectionPoint(6);
        const v8 = Math.log10(Math);
FuzzerInjectionPoint(7);
        function f9(a10, a11, a12) {
FuzzerInjectionPoint(8);
            a12 & v0;
FuzzerInjectionPoint(9);
            return a10;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        f9(f9, C6, v8);
FuzzerInjectionPoint(12);
        return f2;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(15);
    return f2(f1, f1, f2);
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
f1();