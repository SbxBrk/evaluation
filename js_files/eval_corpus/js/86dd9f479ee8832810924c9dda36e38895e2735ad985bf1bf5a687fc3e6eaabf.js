
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(4096);
FuzzerInjectionPoint(2);
const v9 = {

    toString(a4, a5) {
FuzzerInjectionPoint(4);
        function f6() {
FuzzerInjectionPoint(5);
            return f6;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        function f7(a8) {
FuzzerInjectionPoint(8);
            return a8;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        Object.defineProperty(a4, 1242, { get: f6, set: f7 });
FuzzerInjectionPoint(11);
        return a4;
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
try { v9.toString(v2); } catch (e) {}