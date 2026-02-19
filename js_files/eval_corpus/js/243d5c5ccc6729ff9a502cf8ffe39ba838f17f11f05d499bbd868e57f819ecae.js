
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v5 = {

        ...a1,

        get c() {
FuzzerInjectionPoint(5);
            this[Symbol] = this;
FuzzerInjectionPoint(6);
            return Symbol;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    function f6() {
FuzzerInjectionPoint(10);
        return a2;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    function f7(a8) {
FuzzerInjectionPoint(13);
        return f0;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    Object.defineProperty(v5, Symbol.toPrimitive, { configurable: true, enumerable: true, get: f6, set: f7 });
FuzzerInjectionPoint(16);
    return v5;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0(f0());