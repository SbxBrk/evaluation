
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = -(-663532.7850352083);
FuzzerInjectionPoint(3);
    const v3 = v2 ^ v2;
FuzzerInjectionPoint(4);
    const v7 = {

        n() {
FuzzerInjectionPoint(6);
            f0(this, v3);
FuzzerInjectionPoint(7);
            return f0;
FuzzerInjectionPoint(8);
        },

        get a() {
FuzzerInjectionPoint(10);
            return this;
FuzzerInjectionPoint(11);
        },

    };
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