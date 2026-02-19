
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v12 = {

    m(a1, a2) {
FuzzerInjectionPoint(3);
        function f3() {
FuzzerInjectionPoint(4);
            return this;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        function f4(a5) {
FuzzerInjectionPoint(7);
            try {
FuzzerInjectionPoint(8);
                BigUint64Array(a1, a2, a1);
FuzzerInjectionPoint(9);
            } catch(e8) {
FuzzerInjectionPoint(10);
                e8.stack;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            return a5;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        Object.defineProperty(a1, "m", { configurable: true, enumerable: true, get: f3, set: f4 });
FuzzerInjectionPoint(15);
        const v10 = {};
FuzzerInjectionPoint(16);
        Object.defineProperty(v10, "toString", { configurable: true, enumerable: true, value: f4 });
FuzzerInjectionPoint(17);
        v10.toString();
FuzzerInjectionPoint(18);
        return f4;
FuzzerInjectionPoint(19);
    },

};
FuzzerInjectionPoint(21);
v12.m(v12);