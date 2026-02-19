
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v19 = {

    m(a2, a3) {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            class C5 {

            }
FuzzerInjectionPoint(6);
            const v6 = (9223372036854775807).__proto__;
FuzzerInjectionPoint(7);
            v6[Symbol.toPrimitive] = Array;
FuzzerInjectionPoint(8);
            function f9(a10, a11, a12) {
FuzzerInjectionPoint(9);
                return a10;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            const v15 = [C5,v6];
FuzzerInjectionPoint(12);
            Worker(f9, { arguments: v15, type: "function" });
FuzzerInjectionPoint(13);
        } catch(e18) {
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        return a3;
FuzzerInjectionPoint(16);
    },

};
FuzzerInjectionPoint(18);
v19.m();