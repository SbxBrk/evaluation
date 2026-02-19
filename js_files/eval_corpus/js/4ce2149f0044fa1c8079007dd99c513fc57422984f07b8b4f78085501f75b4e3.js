
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = Array.fromAsync();
FuzzerInjectionPoint(3);
    v5.constructor = f0;
FuzzerInjectionPoint(4);
    v5.finally();
FuzzerInjectionPoint(5);
    return Array;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f7(a8) {
FuzzerInjectionPoint(8);
    return a8(a8, a8);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(f0, Symbol.species, { value: f7 });
FuzzerInjectionPoint(11);
f0.call();
FuzzerInjectionPoint(12);