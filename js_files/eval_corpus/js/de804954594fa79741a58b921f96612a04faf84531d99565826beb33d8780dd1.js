
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-268435456n,-268435456n,-268435456n,-268435456n,-268435456n];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
        class C7 {

        }
FuzzerInjectionPoint(6);
        const v9 = Math.log10(Math);
FuzzerInjectionPoint(7);
        function f10(a11, a12, a13) {
FuzzerInjectionPoint(8);
            a13 + a13;
FuzzerInjectionPoint(9);
            a13 & v1;
FuzzerInjectionPoint(10);
            return f3;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        try { f10(a5, -268435456n, -268435456n); } catch (e) {}
FuzzerInjectionPoint(13);
        return f10(f10, C7, v9);
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(16);
    f3(f2, f2, f3);
FuzzerInjectionPoint(17);
    return f3;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f2();
FuzzerInjectionPoint(20);
f2();
FuzzerInjectionPoint(21);
f2();