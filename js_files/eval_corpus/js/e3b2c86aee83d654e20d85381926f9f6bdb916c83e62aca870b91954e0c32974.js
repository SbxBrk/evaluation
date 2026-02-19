
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v6 = {

        toString(a2, a3) {
FuzzerInjectionPoint(4);
            return Symbol.species;
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    return v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v7 = f0();
FuzzerInjectionPoint(10);
const t8 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(11);
const v12 = t8();
FuzzerInjectionPoint(12);
try { v12.formatRange(v12, v7); } catch (e) {}