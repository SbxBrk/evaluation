
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = -(-4294967295);
FuzzerInjectionPoint(3);
    const v6 = v5 + v5;
FuzzerInjectionPoint(4);
    function f7(a8, a9) {
FuzzerInjectionPoint(5);
        v6 ?? v6;
FuzzerInjectionPoint(6);
        return a8;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v12 = {

        get a() {
FuzzerInjectionPoint(10);
            return this;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    return v12;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v13 = f0(f0, f0, f0);
FuzzerInjectionPoint(16);
f0(v13, v13, f0);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();