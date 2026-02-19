
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = (7).toString();
FuzzerInjectionPoint(2);
class C2 {

    static {
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            const v4 = {};
FuzzerInjectionPoint(6);
            function f5() {
FuzzerInjectionPoint(7);
                return f5;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            function f6(a7) {
FuzzerInjectionPoint(10);
                f6.length = a7;
FuzzerInjectionPoint(11);
                for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(12);
                }
FuzzerInjectionPoint(13);
                return v4;
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            Object.defineProperty(v4, 65536, { enumerable: true, get: f5, set: f6 });
FuzzerInjectionPoint(16);
            v4[65536] = v4;
FuzzerInjectionPoint(17);
        } catch(e9) {
FuzzerInjectionPoint(18);
            const v10 = e9.stack;
FuzzerInjectionPoint(19);
            v10.trim();
FuzzerInjectionPoint(20);
            v10.replace(7, v1);
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
    }

}