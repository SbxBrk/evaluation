
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [449.38450831539944,-1000000000.0,59.53626402819964,3.0,-1e-15,209053.91153648333];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    let v2 = -663532.7850352083;
FuzzerInjectionPoint(4);
    v2++;
FuzzerInjectionPoint(5);
    const v4 = ~v2;
FuzzerInjectionPoint(6);
    const v11 = {

        n(a6, a7, a8, a9) {
FuzzerInjectionPoint(8);
            v0.splice(v4);
FuzzerInjectionPoint(9);
            return v4;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    return v11;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1();