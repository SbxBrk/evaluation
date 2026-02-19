
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    try { a3(4, a2, a3, 4); } catch (e) {}
FuzzerInjectionPoint(3);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(4);
        function f10(a11, a12, a13) {
FuzzerInjectionPoint(5);
            let v14 = 1734;
FuzzerInjectionPoint(6);
            function f16() {
FuzzerInjectionPoint(7);
                function f17(a18) {
FuzzerInjectionPoint(8);
                    return f17;
FuzzerInjectionPoint(9);
                }
FuzzerInjectionPoint(10);
                function f19() {
FuzzerInjectionPoint(11);
                    return a4;
FuzzerInjectionPoint(12);
                }
FuzzerInjectionPoint(13);
                function f20() {
FuzzerInjectionPoint(14);
                    v14 ^= 1073741824;
FuzzerInjectionPoint(15);
                    return a7;
FuzzerInjectionPoint(16);
                }
FuzzerInjectionPoint(17);
                f19.constructor = f20;
FuzzerInjectionPoint(18);
                const t17 = f19.constructor;
FuzzerInjectionPoint(19);
                t17();
FuzzerInjectionPoint(20);
                return a13;
FuzzerInjectionPoint(21);
            }
FuzzerInjectionPoint(22);
            f16.apply(1073741824);
FuzzerInjectionPoint(23);
            return f16();
FuzzerInjectionPoint(24);
        }
FuzzerInjectionPoint(25);
        f10(a8, a7, a2);
FuzzerInjectionPoint(26);
        f10(f10, a8, a9);
FuzzerInjectionPoint(27);
        f10();
FuzzerInjectionPoint(28);
        return a7;
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    const v28 = f6(a4, f1, f6);
FuzzerInjectionPoint(31);
    f6(a3, v28, v28);
FuzzerInjectionPoint(32);
    return a4;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f1(4, f1);
FuzzerInjectionPoint(35);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(36);
f1();
FuzzerInjectionPoint(37);