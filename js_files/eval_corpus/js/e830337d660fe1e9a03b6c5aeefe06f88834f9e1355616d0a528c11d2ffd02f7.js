
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function f3(a4) {
FuzzerInjectionPoint(3);
        this.console.trace(a4);
FuzzerInjectionPoint(4);
        return Symbol;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f3();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = Symbol.species;
FuzzerInjectionPoint(9);
Symbol[v9] = f1;
FuzzerInjectionPoint(10);
const v10 = [v9];
FuzzerInjectionPoint(11);
v10.constructor = Symbol;
FuzzerInjectionPoint(12);
v10.concat(f1);
FuzzerInjectionPoint(13);