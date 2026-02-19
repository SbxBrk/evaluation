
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
        class C5 {

        }
FuzzerInjectionPoint(12);
        const v6 = /([^123]*)/vsgy;
FuzzerInjectionPoint(13);
        try { ("function").replace(v6, C5); } catch (e) {}
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();