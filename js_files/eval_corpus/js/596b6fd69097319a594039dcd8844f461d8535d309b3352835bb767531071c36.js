
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f7(a8) {
FuzzerInjectionPoint(2);
    async function* f9(a10, a11, a12) {
FuzzerInjectionPoint(3);
        yield* a8;
FuzzerInjectionPoint(4);
        return a12;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f9().return().catch();
FuzzerInjectionPoint(7);
    return f7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const t8 = f7(1.7976931348623157e+308);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(t8(16));
FuzzerInjectionPoint(11);
f7("MIN_SAFE_INTEGER");
FuzzerInjectionPoint(12);