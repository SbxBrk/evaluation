
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [449.38450831539944,-1000000000.0,59.53626402819964,3.0,-1e-15,209053.91153648333];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v3 = -(-663532.7850352083);
FuzzerInjectionPoint(4);
    ~v3;
FuzzerInjectionPoint(5);
    const v12 = {

        3735770665: -663532.7850352083,

        n(a6, a7, a8, a9) {
FuzzerInjectionPoint(8);
            v0.splice(v3);
FuzzerInjectionPoint(9);
            return a9;
FuzzerInjectionPoint(10);
        },

        get a() {
FuzzerInjectionPoint(12);
            return v3;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    v12[3735770665] = v12;
FuzzerInjectionPoint(16);
    return v0;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(21);
f1();