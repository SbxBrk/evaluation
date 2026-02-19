
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        f0();
FuzzerInjectionPoint(4);
    } catch(e2) {
FuzzerInjectionPoint(5);
        const v4 = {

            get f() {
FuzzerInjectionPoint(7);
                return this;
FuzzerInjectionPoint(8);
            },

        };
FuzzerInjectionPoint(10);
        const t9 = d8.serializer.serialize;
FuzzerInjectionPoint(11);
        t9(v4);
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();