
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f3(a4) {
FuzzerInjectionPoint(3);
        const v5 = a4 ?? a4;
FuzzerInjectionPoint(4);
        function f6() {
FuzzerInjectionPoint(5);
            return v5;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        function f7(a8) {
FuzzerInjectionPoint(8);
            v5 >>> a8;
FuzzerInjectionPoint(9);
            return a8;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        ([-4.0,f6]).some(f7);
FuzzerInjectionPoint(12);
        return v5;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f3(constructor);
FuzzerInjectionPoint(15);
    f3();
FuzzerInjectionPoint(16);
    f3();
FuzzerInjectionPoint(17);
    return f0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v15 = f0();
FuzzerInjectionPoint(20);
v15();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(22);
v15();
FuzzerInjectionPoint(23);