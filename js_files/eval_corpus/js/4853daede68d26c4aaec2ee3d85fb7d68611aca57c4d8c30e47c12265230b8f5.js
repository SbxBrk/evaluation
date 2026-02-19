
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [f0,f0,f0,f0];
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        const v5 = {

            __proto__: v1,

            valueOf() {
FuzzerInjectionPoint(7);
                this.find();
FuzzerInjectionPoint(8);
                return f2;
FuzzerInjectionPoint(9);
            },

        };
FuzzerInjectionPoint(11);
        return v5.valueOf(v1);
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    try { f2(); } catch (e) {}
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();