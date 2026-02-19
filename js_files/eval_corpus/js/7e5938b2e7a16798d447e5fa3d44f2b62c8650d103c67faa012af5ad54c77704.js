
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v2 = 0; v2 < 100; v2++) {
FuzzerInjectionPoint(2);
    const v6 = {

        valueOf() {
FuzzerInjectionPoint(4);
            try { this(-268435456); } catch (e) {}
FuzzerInjectionPoint(5);
            function f5() {
FuzzerInjectionPoint(6);
                return f5;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    v6.valueOf();
FuzzerInjectionPoint(11);
}