
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static {
FuzzerInjectionPoint(3);
        const v2 = `
FuzzerInjectionPoint(4);
            try { this["defineProperties"](); } catch (e) {}
FuzzerInjectionPoint(5);
        `;
FuzzerInjectionPoint(6);
        eval(v2);
FuzzerInjectionPoint(7);
    }

}