
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            const v2 = {};
FuzzerInjectionPoint(5);
            function f3() {
FuzzerInjectionPoint(6);
                return v2;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            function f4(a5) {
FuzzerInjectionPoint(9);
                f4.length = a5;
FuzzerInjectionPoint(10);
                return [1000000.0,-1.0,0.004296106259257915,-2.220446049250313e-16,1000000.0,-1.0,1.7976931348623157e+308,-8.245120601882238];
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            Object.defineProperty(v2, 65536, { enumerable: true, get: f3, set: f4 });
FuzzerInjectionPoint(13);
            v2[65536] = v2;
FuzzerInjectionPoint(14);
        } catch(e7) {
FuzzerInjectionPoint(15);
            const v8 = e7.stack;
FuzzerInjectionPoint(16);
            try { v8.search(v8); } catch (e) {}
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
    }

}