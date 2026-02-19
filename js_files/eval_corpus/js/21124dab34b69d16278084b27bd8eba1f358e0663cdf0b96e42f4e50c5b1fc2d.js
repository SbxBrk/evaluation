
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function F7(a9, a10) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        this.h = a10;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v11 = new F7(979633102, 979633102);
FuzzerInjectionPoint(7);
    new F7(-58671, -1485624665);
FuzzerInjectionPoint(8);
    v11.c;
FuzzerInjectionPoint(9);
    const v19 = {

        toString(a15, a16, a17) {
FuzzerInjectionPoint(11);
            F7(this, -58671);
FuzzerInjectionPoint(12);
            return a16;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return v19;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v20 = f0(f0, f0, f0);
FuzzerInjectionPoint(18);
const v21 = f0(v20, f0, f0);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(20);
f0(v20, v21, v20);