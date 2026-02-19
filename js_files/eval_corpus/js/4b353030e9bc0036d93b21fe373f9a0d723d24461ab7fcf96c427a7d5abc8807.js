
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = {

        get b() {
FuzzerInjectionPoint(4);
            super[this] = -2147483649;
FuzzerInjectionPoint(5);
            return -2147483649;
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    v3.toString = f0;
FuzzerInjectionPoint(9);
    return v3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v4 = f0();
FuzzerInjectionPoint(12);
try { JSON.stringify(v4); } catch (e) {}