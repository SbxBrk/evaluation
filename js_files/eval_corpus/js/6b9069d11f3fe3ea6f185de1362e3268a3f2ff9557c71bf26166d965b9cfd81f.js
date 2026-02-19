
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static {
FuzzerInjectionPoint(3);
        const v2 = `
FuzzerInjectionPoint(4);
            this["defineProperties"]();
FuzzerInjectionPoint(5);
        `;
FuzzerInjectionPoint(6);
        const v5 = v2.trim(C0, v2, v2);
FuzzerInjectionPoint(7);
        try { eval(v5); } catch (e) {}
FuzzerInjectionPoint(8);
    }

}