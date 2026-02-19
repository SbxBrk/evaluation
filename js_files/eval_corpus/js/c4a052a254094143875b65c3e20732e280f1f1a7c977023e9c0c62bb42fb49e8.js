
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v6 = {

        o(a2) {
FuzzerInjectionPoint(4);
            this[Symbol.iterator] = f0;
FuzzerInjectionPoint(5);
            let [,,v5] = a2;
FuzzerInjectionPoint(6);
            return a2;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    return v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v7 = f0();
FuzzerInjectionPoint(12);
try { v7.o(v7); } catch (e) {}