
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3(a4) {
FuzzerInjectionPoint(3);
        function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
            class C9 {

            }
FuzzerInjectionPoint(6);
            C9.bind(f3, f0, f5, f5);
FuzzerInjectionPoint(7);
            Math.asin(a7);
FuzzerInjectionPoint(8);
            return Math.sin(Math);
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f5(f5, f5(f5, f5));
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(12);
        return a4;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v16 = f3(f3);
FuzzerInjectionPoint(15);
    return v16(a2, f3, f3, v16);
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v18 = f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(20);
f0(v18, f0);