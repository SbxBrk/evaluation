
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    try { a3(); } catch (e) {}
FuzzerInjectionPoint(3);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(4);
        function f7(a8, a9, a10) {
FuzzerInjectionPoint(5);
            function f11(a12, a13, a14) {
FuzzerInjectionPoint(6);
                let v15 = 1734;
FuzzerInjectionPoint(7);
                function f17() {
FuzzerInjectionPoint(8);
                    function f18() {
FuzzerInjectionPoint(9);
                    }
FuzzerInjectionPoint(10);
                    function f19() {
FuzzerInjectionPoint(11);
                        return v15 ^= 1073741824;
FuzzerInjectionPoint(12);
                    }
FuzzerInjectionPoint(13);
                    f18.constructor = f19;
FuzzerInjectionPoint(14);
                    return 4;
FuzzerInjectionPoint(15);
                }
FuzzerInjectionPoint(16);
                f17.apply();
FuzzerInjectionPoint(17);
                return f17();
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            f11(f1, f7, a3);
FuzzerInjectionPoint(20);
            f11(a2, a9, a3);
FuzzerInjectionPoint(21);
            f11(a4, a8, a10);
FuzzerInjectionPoint(22);
            return 4;
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
        f7();
FuzzerInjectionPoint(25);
        f7(a3, a4, 4);
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    return a4;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f1(4, f1);
FuzzerInjectionPoint(30);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(31);
f1();
FuzzerInjectionPoint(32);