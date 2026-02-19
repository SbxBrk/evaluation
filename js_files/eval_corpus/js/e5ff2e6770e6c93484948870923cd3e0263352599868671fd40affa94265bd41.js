
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [449.38450831539944,-1000000000.0,59.53626402819964,3.0,-1e-15,209053.91153648333];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v3 = -(-663532.7850352083);
FuzzerInjectionPoint(4);
    v3 << v3;
FuzzerInjectionPoint(5);
    const v11 = {

        n(a6, a7, a8, a9) {
FuzzerInjectionPoint(7);
            v0.splice(v3);
FuzzerInjectionPoint(8);
            return this;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    return v11;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();