
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {
FuzzerInjectionPoint(2);
    const v8 = {

        ["buffer"](a6) {
FuzzerInjectionPoint(4);
            a6.localeCompare(a4, a4, a4);
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    try { v8.buffer("buffer"); } catch (e) {}
FuzzerInjectionPoint(8);
    return a4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3("h");
FuzzerInjectionPoint(11);
f3("lUT");