
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = 1734;
FuzzerInjectionPoint(3);
    function f6() {
FuzzerInjectionPoint(4);
        function f7() {
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        function f8() {
FuzzerInjectionPoint(7);
            v4 ^= 1073741824;
FuzzerInjectionPoint(8);
            return f0;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f7.constructor = f8;
FuzzerInjectionPoint(11);
        const t10 = f7.constructor;
FuzzerInjectionPoint(12);
        t10();
FuzzerInjectionPoint(13);
        return f7;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f6.apply();
FuzzerInjectionPoint(16);
    f6();
FuzzerInjectionPoint(17);
    return a2;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0(f0, f0, f0);
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);