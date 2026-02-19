
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
        let v5 = 13n;
FuzzerInjectionPoint(4);
        function f7() {
FuzzerInjectionPoint(5);
            v5 &= 129n;
FuzzerInjectionPoint(6);
            return f1;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        f7();
FuzzerInjectionPoint(9);
        f7();
FuzzerInjectionPoint(10);
        return a3;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
    return f1(f0, f1, f0);
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);