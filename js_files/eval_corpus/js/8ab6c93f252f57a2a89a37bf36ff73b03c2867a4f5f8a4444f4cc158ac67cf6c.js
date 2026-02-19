
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v9 = {

    p(a1, a2) {
FuzzerInjectionPoint(3);
        const t0 = constructor().SyntaxError;
FuzzerInjectionPoint(4);
        const v6 = t0();
FuzzerInjectionPoint(5);
        let v8;
FuzzerInjectionPoint(6);
        try { v8 = Symbol.keyFor(v6); } catch (e) {}
FuzzerInjectionPoint(7);
        return v8;
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
v9.p();