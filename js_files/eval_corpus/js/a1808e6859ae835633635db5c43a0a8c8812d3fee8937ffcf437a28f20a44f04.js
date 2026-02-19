
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = a1.fontcolor();
FuzzerInjectionPoint(3);
    function f4(a5) {
FuzzerInjectionPoint(4);
        this.console.trace(a2, v3);
FuzzerInjectionPoint(5);
        return f0;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f4(v3);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v10 = [f0,f0,f0,f0];
FuzzerInjectionPoint(10);
v10[Symbol.split] = f0;
FuzzerInjectionPoint(11);
("63515").constructor.fromCodePoint("63515").split(v10);
FuzzerInjectionPoint(12);