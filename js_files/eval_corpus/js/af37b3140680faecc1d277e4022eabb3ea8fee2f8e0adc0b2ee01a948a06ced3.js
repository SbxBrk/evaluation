
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new Float64Array();
FuzzerInjectionPoint(2);
const t1 = v6.constructor;
FuzzerInjectionPoint(3);
new t1(Float64Array);
FuzzerInjectionPoint(4);
const v14 = {

    set b(a10) {
FuzzerInjectionPoint(6);
        class C11 {

            static {
FuzzerInjectionPoint(8);
            }

        }
FuzzerInjectionPoint(10);
    },

};