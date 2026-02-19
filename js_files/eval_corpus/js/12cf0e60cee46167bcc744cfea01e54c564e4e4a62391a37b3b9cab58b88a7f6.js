
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1(a2) {
FuzzerInjectionPoint(5);
    const v4 = constructor();
FuzzerInjectionPoint(6);
    const v6 = Symbol.toPrimitive;
FuzzerInjectionPoint(7);
    const v19 = {

        toString(a8, a9, a10, a11) {
FuzzerInjectionPoint(9);
            function f12(a13, a14, a15, a16) {
FuzzerInjectionPoint(10);
                return { ...this };
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            f12(Symbol, v4, f1, a9);
FuzzerInjectionPoint(13);
            return a10;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    v19.toString(f1, Symbol, v19, f0);
FuzzerInjectionPoint(17);
    v4[v6] = f0;
FuzzerInjectionPoint(18);
    return f0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f1(f0);
FuzzerInjectionPoint(21);
f1();