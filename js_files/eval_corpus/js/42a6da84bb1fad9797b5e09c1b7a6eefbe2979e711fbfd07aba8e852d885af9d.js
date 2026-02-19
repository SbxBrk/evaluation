
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
v0[73] = [v0];
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    const v13 = {

        o(a6) {
FuzzerInjectionPoint(6);
            function f7(a8) {
FuzzerInjectionPoint(7);
                return f7;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            Worker(f7, { arguments: a4, type: "function" });
FuzzerInjectionPoint(10);
            return this;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    try { v13.o(); } catch (e) {}
FuzzerInjectionPoint(14);
    return a4;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f2(f2, v0);