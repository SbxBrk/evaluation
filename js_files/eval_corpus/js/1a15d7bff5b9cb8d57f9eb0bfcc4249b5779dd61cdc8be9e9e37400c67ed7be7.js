
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function F4(a6, a7) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        this.h = a7;
FuzzerInjectionPoint(5);
        this.c = -58671;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v8 = new F4(979633102, 979633102);
FuzzerInjectionPoint(8);
    const v9 = new F4(-58671, -1485624665);
FuzzerInjectionPoint(9);
    function f10(a11, a12) {
FuzzerInjectionPoint(10);
        a12.c;
FuzzerInjectionPoint(11);
        const v19 = {

            toString(a15, a16, a17) {
FuzzerInjectionPoint(13);
                a12.n(a11);
FuzzerInjectionPoint(14);
                return a16;
FuzzerInjectionPoint(15);
            },

            ...v9,

        };
FuzzerInjectionPoint(18);
        return v19;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    f10(-58671, f10(979633102, v8));
FuzzerInjectionPoint(21);
    return v9;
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