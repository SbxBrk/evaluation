
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -4.783644909727003;
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v9 = {

        n(a6, a7) {
FuzzerInjectionPoint(5);
            ++v0;
FuzzerInjectionPoint(6);
            return a2;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    return f1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
[v0,f1];