
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9007199254740992,174387756,-12,-56725,-16,1000,-13,128,-8];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    async function* f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
        await (v0 << a6);
FuzzerInjectionPoint(5);
        yield* [a2];
FuzzerInjectionPoint(6);
        return a6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f3();
FuzzerInjectionPoint(9);
    return f1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v11 = f1();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(v11(v11));
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);