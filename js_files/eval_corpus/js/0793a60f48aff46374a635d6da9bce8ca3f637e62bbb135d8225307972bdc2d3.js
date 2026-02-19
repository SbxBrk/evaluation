
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        function f2() {
FuzzerInjectionPoint(4);
            return f2;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        function f5(a6) {
FuzzerInjectionPoint(7);
            const v7 = { __proto__: f2, b: a6 };
FuzzerInjectionPoint(8);
            return f1;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f5(0.0);
FuzzerInjectionPoint(11);
        f5(Infinity);
FuzzerInjectionPoint(12);
        return f0;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f1();
FuzzerInjectionPoint(15);
    f1();
FuzzerInjectionPoint(16);
    f1();
FuzzerInjectionPoint(17);
    return f1;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);