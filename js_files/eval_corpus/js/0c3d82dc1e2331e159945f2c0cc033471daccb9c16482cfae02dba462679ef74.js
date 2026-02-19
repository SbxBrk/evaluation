
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        const v4 = this.console;
FuzzerInjectionPoint(4);
        v4.trace(f1, v4);
FuzzerInjectionPoint(5);
        return f0;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f1(f1);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new f0();
FuzzerInjectionPoint(10);