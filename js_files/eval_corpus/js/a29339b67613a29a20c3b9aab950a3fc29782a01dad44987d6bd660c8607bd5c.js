
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v6 = {

        p(a3, a4) {
FuzzerInjectionPoint(4);
            for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(5);
                super[v5] = Set;
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            return Set;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    Object.defineProperty(v6, 4, { configurable: true, enumerable: true, value: f1 });
FuzzerInjectionPoint(11);
    v6["p"]();
FuzzerInjectionPoint(12);
    return f1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1();