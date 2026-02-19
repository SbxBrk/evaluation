
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = ("stringify").anchor("stringify");
FuzzerInjectionPoint(3);
    function f3(a4) {
FuzzerInjectionPoint(4);
        const v6 = this.console;
FuzzerInjectionPoint(5);
        v6.trace(a4, v6, v6, f3);
FuzzerInjectionPoint(6);
        return v6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f3("stringify");
FuzzerInjectionPoint(9);
    return v2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0.valueOf = f0;
FuzzerInjectionPoint(12);
f0().slice(f0);
FuzzerInjectionPoint(13);