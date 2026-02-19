
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        return a6;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    for (const v8 of "execution") {
FuzzerInjectionPoint(6);
        function f10(a11, a12, a13) {
FuzzerInjectionPoint(7);
            for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(8);
                for (const v15 of "55855") {
FuzzerInjectionPoint(9);
                    const v16 = { construct: f4 };
FuzzerInjectionPoint(10);
                }
FuzzerInjectionPoint(11);
                d8.FastCAPI;
FuzzerInjectionPoint(12);
                let v19 = 2;
FuzzerInjectionPoint(13);
                ({"prototype":v19,} = Promise);
FuzzerInjectionPoint(14);
                eval(a12);
FuzzerInjectionPoint(15);
            }
FuzzerInjectionPoint(16);
            return a13;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        f10(v8, f0, v8);
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    return f4;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f0(f0, f0);
FuzzerInjectionPoint(23);
f0(f0, f0);
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(25);
f0();
FuzzerInjectionPoint(26);