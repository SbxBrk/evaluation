
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = Array.fromAsync(a3, a2, a2, Array);
FuzzerInjectionPoint(3);
    v6.constructor = f1;
FuzzerInjectionPoint(4);
    return v6.finally();
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f8(a9) {
FuzzerInjectionPoint(7);
    return a9(a9, a9);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(f1, Symbol.species, { value: f8 });
FuzzerInjectionPoint(10);
f1.call();
FuzzerInjectionPoint(11);
const v15 = constructor().Error;
FuzzerInjectionPoint(12);
v15.stackTraceLimit = v15;
FuzzerInjectionPoint(13);