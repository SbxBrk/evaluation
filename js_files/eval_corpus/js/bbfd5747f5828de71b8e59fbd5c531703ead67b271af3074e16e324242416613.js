
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v6 = {

        valueOf() {
FuzzerInjectionPoint(4);
            ~[536870912,4];
FuzzerInjectionPoint(5);
            const t0 = 10;
FuzzerInjectionPoint(6);
            t0();
FuzzerInjectionPoint(7);
            return this;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    try { v6.valueOf(f1, f1); } catch (e) {}
FuzzerInjectionPoint(11);
    return f1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();