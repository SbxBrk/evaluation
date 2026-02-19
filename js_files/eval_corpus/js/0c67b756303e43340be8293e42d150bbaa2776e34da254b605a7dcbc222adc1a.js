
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
                        return 1073741824;
FuzzerInjectionPoint(10);
                    }
FuzzerInjectionPoint(11);
                    function f19() {
FuzzerInjectionPoint(12);
                        v15 ^= 1073741824;
FuzzerInjectionPoint(13);
                        return a2;
FuzzerInjectionPoint(14);
                    }
FuzzerInjectionPoint(15);
                    f18.constructor = f19;
FuzzerInjectionPoint(16);
                    const t15 = f18.constructor;
FuzzerInjectionPoint(17);
                    t15(f19);
FuzzerInjectionPoint(18);
                }
FuzzerInjectionPoint(19);
                f17.apply();
FuzzerInjectionPoint(20);
                return a2;
FuzzerInjectionPoint(21);
            }
FuzzerInjectionPoint(22);
            f11(4, a8, f11);
FuzzerInjectionPoint(23);
            f11();
FuzzerInjectionPoint(24);
            return a10;
FuzzerInjectionPoint(25);
        }
FuzzerInjectionPoint(26);
        f7(a2, f7(), a3);
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    function f27(a28, a29) {
FuzzerInjectionPoint(29);
        for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(30);
            try { undefined.m(a28, f27); } catch (e) {}
FuzzerInjectionPoint(31);
        }
FuzzerInjectionPoint(32);
        return a3;
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    f27(a4, 4);
FuzzerInjectionPoint(35);
    return f1;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
const v33 = f1(4, f1);
FuzzerInjectionPoint(38);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(39);
f1(f1, v33, 4);
FuzzerInjectionPoint(40);