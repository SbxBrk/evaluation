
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
            C9.bind(a8, a6, a2, a8, f0);
FuzzerInjectionPoint(7);
            Math.log(a7);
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
    v16(f0, v16, a1, f3, a1);
FuzzerInjectionPoint(16);
    return f0;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0(f0, f0);
FuzzerInjectionPoint(19);
const v19 = f0();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(21);
f0(v19, v19);