
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        (-4294967295).trunc();
FuzzerInjectionPoint(4);
    } catch(e3) {
FuzzerInjectionPoint(5);
        const v4 = e3.name;
FuzzerInjectionPoint(6);
        v4[5];
FuzzerInjectionPoint(7);
        v4.localeCompare();
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v9 = {

        set b(a8) {
FuzzerInjectionPoint(11);
            super[a8] = this;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    return v9;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();