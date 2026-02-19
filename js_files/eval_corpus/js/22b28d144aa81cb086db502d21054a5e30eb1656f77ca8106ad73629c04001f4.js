
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        return f0;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v8 = f4(a1, a1, f0);
FuzzerInjectionPoint(6);
    for (const v9 of "execution") {
FuzzerInjectionPoint(7);
        function f11(a12, a13, a14) {
FuzzerInjectionPoint(8);
            for (let v15 = 0; v15 < 5; v15++) {
FuzzerInjectionPoint(9);
                for (const v16 of "55855") {
FuzzerInjectionPoint(10);
                    const v17 = { construct: v8 };
FuzzerInjectionPoint(11);
                }
FuzzerInjectionPoint(12);
                const v18 = ("55855").repeat();
FuzzerInjectionPoint(13);
                v18.slice(v18);
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            return a14;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        f11();
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return f4;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v21 = f0();
FuzzerInjectionPoint(22);
const v22 = f0(f0, v21);
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(24);
f0(v21, v22);
FuzzerInjectionPoint(25);