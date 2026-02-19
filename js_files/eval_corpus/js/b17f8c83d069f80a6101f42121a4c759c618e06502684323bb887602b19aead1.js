
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [449.38450831539944,-1000000000.0,59.53626402819964,3.0,-1e-15,209053.91153648333];
FuzzerInjectionPoint(2);
let v1 = 1;
FuzzerInjectionPoint(3);
v1--;
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    let v5 = -663532.7850352083;
FuzzerInjectionPoint(6);
    const v6 = v5++;
FuzzerInjectionPoint(7);
    v6 * v6;
FuzzerInjectionPoint(8);
    const v8 = -v5;
FuzzerInjectionPoint(9);
    const v18 = {

        3735770665: v5,

        set a(a10) {
FuzzerInjectionPoint(12);
        },

        n(a12, a13, a14, a15) {
FuzzerInjectionPoint(14);
            v0.splice(v8);
FuzzerInjectionPoint(15);
            return a12;
FuzzerInjectionPoint(16);
        },

        [v1]: 8,

        get a() {
FuzzerInjectionPoint(19);
            return this;
FuzzerInjectionPoint(20);
        },

    };
FuzzerInjectionPoint(22);
    const v19 = v18.a;
FuzzerInjectionPoint(23);
    v19 ?? v19;
FuzzerInjectionPoint(24);
    return v18;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f4();
FuzzerInjectionPoint(27);
f4();
FuzzerInjectionPoint(28);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(29);
f4();