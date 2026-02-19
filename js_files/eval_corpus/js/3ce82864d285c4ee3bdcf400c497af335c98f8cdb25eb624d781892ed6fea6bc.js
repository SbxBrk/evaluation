
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v10 = {

        set a(a3) {
FuzzerInjectionPoint(4);
        },

        toString(a5, a6) {
FuzzerInjectionPoint(6);
            return this;
FuzzerInjectionPoint(7);
        },

        n(a8) {
FuzzerInjectionPoint(9);
            this.toString();
FuzzerInjectionPoint(10);
            return f0;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    v10.n();
FuzzerInjectionPoint(14);
    function f12(a13) {
FuzzerInjectionPoint(15);
        return v10;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return a1;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0(f0);
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(22);
f0(f0);