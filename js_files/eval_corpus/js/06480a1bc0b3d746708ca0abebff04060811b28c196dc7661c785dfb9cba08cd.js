
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        const v2 = [f1,f1];
FuzzerInjectionPoint(4);
        function f3() {
FuzzerInjectionPoint(5);
            const v6 = {

                __proto__: v2,

                valueOf() {
FuzzerInjectionPoint(8);
                    this.find();
FuzzerInjectionPoint(9);
                    return f3;
FuzzerInjectionPoint(10);
                },

            };
FuzzerInjectionPoint(12);
            v6.valueOf(f1, v6, f0);
FuzzerInjectionPoint(13);
            return v2;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        try { f3(); } catch (e) {}
FuzzerInjectionPoint(16);
        return f0;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    f1();
FuzzerInjectionPoint(19);
    f1();
FuzzerInjectionPoint(20);
    f1();
FuzzerInjectionPoint(21);
    return f1;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);
f0();
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(26);
f0();