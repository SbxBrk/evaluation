
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v7 = {

        valueOf(a2) {
FuzzerInjectionPoint(4);
            for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(5);
                let v5;
FuzzerInjectionPoint(6);
                try { v5 = ("toSorted").match(...v4); } catch (e) {}
FuzzerInjectionPoint(7);
                v5 ?? v5;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            return a2;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    return v7.valueOf();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();