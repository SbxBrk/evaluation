
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    try { a5(); } catch (e) {}
FuzzerInjectionPoint(6);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(7);
        Symbol[Symbol.species] = f0;
FuzzerInjectionPoint(8);
        function f11(a12, a13, a14) {
FuzzerInjectionPoint(9);
            function f15(a16, a17, a18) {
FuzzerInjectionPoint(10);
                function f19() {
FuzzerInjectionPoint(11);
                    function f20() {
FuzzerInjectionPoint(12);
                        return a12;
FuzzerInjectionPoint(13);
                    }
FuzzerInjectionPoint(14);
                    function f21() {
FuzzerInjectionPoint(15);
                        return a18;
FuzzerInjectionPoint(16);
                    }
FuzzerInjectionPoint(17);
                    f20.constructor = f21;
FuzzerInjectionPoint(18);
                    return f20;
FuzzerInjectionPoint(19);
                }
FuzzerInjectionPoint(20);
                f19.apply();
FuzzerInjectionPoint(21);
                f19();
FuzzerInjectionPoint(22);
                return a12;
FuzzerInjectionPoint(23);
            }
FuzzerInjectionPoint(24);
            f15();
FuzzerInjectionPoint(25);
            const v25 = f15(Symbol, a12, a14);
FuzzerInjectionPoint(26);
            f15();
FuzzerInjectionPoint(27);
            return v25;
FuzzerInjectionPoint(28);
        }
FuzzerInjectionPoint(29);
        f11(a5, 4, Symbol);
FuzzerInjectionPoint(30);
        f11(a6, a4, v8);
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    return a5;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
const v29 = f3(4, f3);
FuzzerInjectionPoint(35);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(36);
f3(f0, v29, f0);
FuzzerInjectionPoint(37);