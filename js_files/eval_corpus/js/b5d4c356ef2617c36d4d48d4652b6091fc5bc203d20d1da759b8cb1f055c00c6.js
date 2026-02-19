
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = /(?:a+)?\x60(x)(x)(x)\3*/ds;
FuzzerInjectionPoint(3);
    async function* f6(a7, a8, a9) {
FuzzerInjectionPoint(4);
        a9[Symbol.asyncIterator] = Symbol;
FuzzerInjectionPoint(5);
        yield* v4;
FuzzerInjectionPoint(6);
        return f0;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f6(f6, Symbol, v4).next().catch(f6);
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0(f0, f0, f0);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0());
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);