
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(2);
    const v28 = {

        get g() {
FuzzerInjectionPoint(4);
            !this;
FuzzerInjectionPoint(5);
            Math.sqrt();
FuzzerInjectionPoint(6);
            return a9;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    eval(a10);
FuzzerInjectionPoint(10);
    return "a";
FuzzerInjectionPoint(11);
}