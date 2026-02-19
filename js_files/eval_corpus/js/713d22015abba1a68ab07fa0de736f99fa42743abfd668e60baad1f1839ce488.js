
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let v5;
FuzzerInjectionPoint(3);
    try { v5 = a3(); } catch (e) {}
FuzzerInjectionPoint(4);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(5);
        function f7(a8, a9, a10) {
FuzzerInjectionPoint(6);
            function f11(a12, a13, a14) {
FuzzerInjectionPoint(7);
                let v15 = 1734;
FuzzerInjectionPoint(8);
                function f17() {
FuzzerInjectionPoint(9);
                    function f18() {
FuzzerInjectionPoint(10);
                    }
FuzzerInjectionPoint(11);
                    function f19() {
FuzzerInjectionPoint(12);
                        v15 ^= 1073741824;
FuzzerInjectionPoint(13);
                        return 1073741824;
FuzzerInjectionPoint(14);
                    }
FuzzerInjectionPoint(15);
                    f18.constructor = f19;
FuzzerInjectionPoint(16);
                    const t15 = f18.constructor;
FuzzerInjectionPoint(17);
                    return t15();
FuzzerInjectionPoint(18);
                }
FuzzerInjectionPoint(19);
                return f17.apply();
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
            f11();
FuzzerInjectionPoint(22);
            f11();
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
        f7(v6, f7, f7);
FuzzerInjectionPoint(25);
        f7(a4, a4, 4);
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    function f27(a28, a29) {
FuzzerInjectionPoint(28);
        return v5;
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    f27[Symbol.species] = f27;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
const v32 = f1(4, f1);
FuzzerInjectionPoint(33);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(34);
f1(4, v32, 4);
FuzzerInjectionPoint(35);