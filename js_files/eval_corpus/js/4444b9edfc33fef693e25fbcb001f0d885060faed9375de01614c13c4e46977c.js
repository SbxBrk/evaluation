
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(3);
        f1.length += v5;
FuzzerInjectionPoint(4);
        const v6 = ("55855").repeat(a3);
FuzzerInjectionPoint(5);
        const v7 = v6.slice(v6);
FuzzerInjectionPoint(6);
        const v9 = {

            valueOf() {
FuzzerInjectionPoint(8);
                return v7;
FuzzerInjectionPoint(9);
            },

        };
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return a4;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1(f1, f1, "55855");
FuzzerInjectionPoint(15);
f1("55855", f1, "55855");
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1();