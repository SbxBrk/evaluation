
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    try { a3(4); } catch (e) {}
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
                        return f1;
FuzzerInjectionPoint(10);
                    }
FuzzerInjectionPoint(11);
                    function f19() {
FuzzerInjectionPoint(12);
                        v15 ^= 1073741824;
FuzzerInjectionPoint(13);
                        return a4;
FuzzerInjectionPoint(14);
                    }
FuzzerInjectionPoint(15);
                    f18.constructor = f19;
FuzzerInjectionPoint(16);
                    const t15 = f18.constructor;
FuzzerInjectionPoint(17);
                    t15();
FuzzerInjectionPoint(18);
                    return a9;
FuzzerInjectionPoint(19);
                }
FuzzerInjectionPoint(20);
                f17.apply();
FuzzerInjectionPoint(21);
                return f17();
FuzzerInjectionPoint(22);
            }
FuzzerInjectionPoint(23);
            const v24 = f11(a10, a8, f11);
FuzzerInjectionPoint(24);
            f11();
FuzzerInjectionPoint(25);
            return f11(4, a2, v24);
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
        f7(f1, f7, a4);
FuzzerInjectionPoint(28);
        f7(a2, f1, a3);
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
const v29 = f1(4, f1);
FuzzerInjectionPoint(32);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(33);
f1(f1, 4, v29);
FuzzerInjectionPoint(34);