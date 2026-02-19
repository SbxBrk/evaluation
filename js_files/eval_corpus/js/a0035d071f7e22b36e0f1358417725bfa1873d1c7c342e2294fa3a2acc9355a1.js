
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let i6 = 0, i7 = 10;

        (() => {
FuzzerInjectionPoint(4);
            const v10 = typeof a2 === "bigint";
FuzzerInjectionPoint(5);
            function F11(a13, a14, a15) {
FuzzerInjectionPoint(6);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
                this.c = v10;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            return i7;
FuzzerInjectionPoint(10);
        })();

        i7--) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();