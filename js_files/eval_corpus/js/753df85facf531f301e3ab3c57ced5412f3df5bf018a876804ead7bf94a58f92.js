
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    const v1 = /U\ud808\udf45*Nq/mugiy;
FuzzerInjectionPoint(3);
    function F3(a5, a6) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        const v8 = a5.split.constructor;
FuzzerInjectionPoint(6);
        try { v8(v1, "-5"); } catch (e) {}
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    new F3("-5");
FuzzerInjectionPoint(9);
`;
FuzzerInjectionPoint(10);
eval(v0);
FuzzerInjectionPoint(11);