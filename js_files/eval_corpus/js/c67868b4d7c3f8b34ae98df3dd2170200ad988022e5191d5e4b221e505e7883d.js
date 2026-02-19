
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
        const v7 = a1.toString();
FuzzerInjectionPoint(4);
        v7.replace(v7, a3);
FuzzerInjectionPoint(5);
        const v10 = this.console.trace(a1, f2);
FuzzerInjectionPoint(6);
        function f11() {
FuzzerInjectionPoint(7);
            return v10;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        %OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(10);
        return f2;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f2(a1);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0(f0);
FuzzerInjectionPoint(15);