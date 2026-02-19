
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
        return a3;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f6(a7, a8) {
FuzzerInjectionPoint(7);
    const v12 = {

        ...a8,

        [f1]: a7,

        get f() {
FuzzerInjectionPoint(11);
            try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(12);
            return f6;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return v12;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f6(f6, f6(false));