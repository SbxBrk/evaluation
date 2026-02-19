
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        function f4(a5) {
FuzzerInjectionPoint(4);
            const v6 = a5 & -4294967295;
FuzzerInjectionPoint(5);
            v6 >>> v6;
FuzzerInjectionPoint(6);
            return f1;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        f4(f2);
FuzzerInjectionPoint(9);
        f4(2);
FuzzerInjectionPoint(10);
        return f2;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f2();
FuzzerInjectionPoint(13);
    return f1;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v11 = f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(18);
v11();
FuzzerInjectionPoint(19);