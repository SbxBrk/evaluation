
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-330921396];
FuzzerInjectionPoint(2);
async function* f2(a3, a4) {
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        return v0;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v7 = {

        [f5]() {
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    yield* -5;
FuzzerInjectionPoint(13);
    yield* v0;
FuzzerInjectionPoint(14);
    return f2;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(19);
f2();