
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            const v3 = {};
FuzzerInjectionPoint(5);
            function f4() {
FuzzerInjectionPoint(6);
                return this;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            function f5(a6) {
FuzzerInjectionPoint(9);
                f5.length = f5;
FuzzerInjectionPoint(10);
                return v3;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            Object.defineProperty(v3, 65536, { enumerable: true, get: f4, set: f5 });
FuzzerInjectionPoint(13);
            v3[65536] = v3;
FuzzerInjectionPoint(14);
        } catch(e7) {
FuzzerInjectionPoint(15);
            const v8 = e7.stack;
FuzzerInjectionPoint(16);
            try { v8.padEnd("1073741824"); } catch (e) {}
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
    }

}