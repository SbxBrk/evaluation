
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1() {
FuzzerInjectionPoint(5);
    const v6 = {

        [f0]() {
FuzzerInjectionPoint(7);
        },

        set a(a4) {
FuzzerInjectionPoint(9);
        },

        p() {
FuzzerInjectionPoint(11);
            return this;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    function f7(a8, a9) {
FuzzerInjectionPoint(15);
        return a9;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    const v11 = Symbol.toPrimitive;
FuzzerInjectionPoint(18);
    v6[v11] = f7;
FuzzerInjectionPoint(19);
    return v11;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f1();
FuzzerInjectionPoint(22);
f1();
FuzzerInjectionPoint(23);
f1();