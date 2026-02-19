
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f3(a4) {
FuzzerInjectionPoint(3);
        f0();
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    this[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(6);
    const v8 = this.console;
FuzzerInjectionPoint(7);
    v8.trace(v8);
FuzzerInjectionPoint(8);
    return this;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v10 = f0(f0);
FuzzerInjectionPoint(11);
const t10 = v10.TypeError;
FuzzerInjectionPoint(12);
new t10(v10);
FuzzerInjectionPoint(13);