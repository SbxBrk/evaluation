
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [449.38450831539944,-1000000000.0,59.53626402819964,3.0,-1e-15,209053.91153648333];
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v5 = -(-663532.7850352083);
FuzzerInjectionPoint(4);
    const v15 = {

        3735770665: -663532.7850352083,

        set a(a7) {
FuzzerInjectionPoint(7);
        },

        n(a9, a10, a11, a12) {
FuzzerInjectionPoint(9);
            v0.splice(v5);
FuzzerInjectionPoint(10);
        },

        [1]: 8,

        get a() {
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return v15;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);
f3();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(20);
f3();