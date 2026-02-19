
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    {
FuzzerInjectionPoint(3);
        let v3 = -2.0;
FuzzerInjectionPoint(4);
        Math.fround(f1);
FuzzerInjectionPoint(5);
        function f5() {
FuzzerInjectionPoint(6);
            return f5;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        const v7 = ++v3 >> 10;
FuzzerInjectionPoint(9);
        Math.cosh(v3);
FuzzerInjectionPoint(10);
        Math.tanh(v7);
FuzzerInjectionPoint(11);
        eval(v3);
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return 10;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);