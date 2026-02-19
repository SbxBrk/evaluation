
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        return a5;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v8 = f4(f0, "execution", a2);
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
                let v19 = 2;
FuzzerInjectionPoint(13);
                ({"prototype":v19,} = Promise);
FuzzerInjectionPoint(14);
                Object.defineProperty(v19, "b", { writable: true, configurable: true, enumerable: true, value: Float32Array });
FuzzerInjectionPoint(15);
                const v21 = ("55855").repeat(v9);
FuzzerInjectionPoint(16);
                v21.slice(v21);
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
            return a13;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        f11(f11, f4, f4);
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    return "execution";
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f0(f0, f0);
FuzzerInjectionPoint(25);
f0();
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(27);
f0();
FuzzerInjectionPoint(28);