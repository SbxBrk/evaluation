
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v5 = {

        toString(a3, a4) {
FuzzerInjectionPoint(4);
            return a1;
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    return v5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v6 = f0(f0);
FuzzerInjectionPoint(10);
const v9 = ({}).toString.constructor;
FuzzerInjectionPoint(11);
try { v9(v6); } catch (e) {}