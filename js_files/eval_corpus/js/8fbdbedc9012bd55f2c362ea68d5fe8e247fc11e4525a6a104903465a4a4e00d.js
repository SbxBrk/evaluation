
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static {
FuzzerInjectionPoint(3);
        function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
            const v6 = `
FuzzerInjectionPoint(5);
                arguments = [5.0,-2.2250738585072014e-308];
FuzzerInjectionPoint(6);
            `;
FuzzerInjectionPoint(7);
            eval(v6);
FuzzerInjectionPoint(8);
            return v6;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        try { f2.apply(f2, this, f2); } catch (e) {}
FuzzerInjectionPoint(11);
    }

}