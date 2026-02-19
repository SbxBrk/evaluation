
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [449.38450831539944,-1000000000.0,59.53626402819964,3.0,-1e-15,209053.91153648333];
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v5 = -(-663532.7850352083);
FuzzerInjectionPoint(4);
    v5 ^ v5;
FuzzerInjectionPoint(5);
    const v16 = {

        set a(a8) {
FuzzerInjectionPoint(7);
        },

        n(a10, a11, a12, a13) {
FuzzerInjectionPoint(9);
            v0.splice(v5);
FuzzerInjectionPoint(10);
            return v5;
FuzzerInjectionPoint(11);
        },

        [1]: 8,

        get a() {
FuzzerInjectionPoint(14);
            return this;
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    return v16;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f3();
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(22);
f3();