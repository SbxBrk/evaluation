
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = Array.fromAsync();
FuzzerInjectionPoint(3);
    v5.constructor = f0;
FuzzerInjectionPoint(4);
    return v5.finally();
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f7(a8) {
FuzzerInjectionPoint(7);
    return a8(a8, a8);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(f0, Symbol.species, { value: f7 });
FuzzerInjectionPoint(10);
f0.call(f7, f7, f7);
FuzzerInjectionPoint(11);