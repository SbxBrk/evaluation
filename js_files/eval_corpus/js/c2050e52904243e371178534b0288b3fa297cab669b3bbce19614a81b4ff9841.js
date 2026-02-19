
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3(a4) {
FuzzerInjectionPoint(3);
        return this.console.trace(a2, f0, a4);
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f3.propertyIsEnumerable(a1);
FuzzerInjectionPoint(6);
    f3(a1);
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0[Symbol.split] = f0;
FuzzerInjectionPoint(10);
("63515").constructor.fromCodePoint("63515").split(f0);
FuzzerInjectionPoint(11);