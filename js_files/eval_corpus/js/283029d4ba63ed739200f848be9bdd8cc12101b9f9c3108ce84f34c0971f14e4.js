
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = Symbol.match;
FuzzerInjectionPoint(3);
    v2 == v2;
FuzzerInjectionPoint(4);
    function f4() {
FuzzerInjectionPoint(5);
        const v8 = {

            p(a6, a7) {
FuzzerInjectionPoint(7);
                return f4;
FuzzerInjectionPoint(8);
            },

        };
FuzzerInjectionPoint(10);
        return f4;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(13);
        v9 || v9;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(20);
f0();