
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v1 = [9,29912,1099429812,-65537,5,8,58082,1,268435440,8];
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    a6 % a6;
FuzzerInjectionPoint(5);
    const v8 = a6++;
FuzzerInjectionPoint(6);
    const v10 = {

        e: a6,

        [Infinity]: a5,

        get unscopables() {
FuzzerInjectionPoint(10);
            return v8;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    v10[1] = v10;
FuzzerInjectionPoint(14);
    return a6;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f4(v1, -1.0);
FuzzerInjectionPoint(17);
f4(Infinity, v0);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(19);
f4(2357);