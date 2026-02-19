
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v8 = {

    toString(a1, a2) {
FuzzerInjectionPoint(3);
        function f5() {
FuzzerInjectionPoint(4);
            a2.e = a2;
FuzzerInjectionPoint(5);
            return Int32Array;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        Object.defineProperty(Int32Array, "minimumSignificantDigits", { configurable: true, enumerable: true, get: f5 });
FuzzerInjectionPoint(8);
        (6).toLocaleString("number", Int32Array);
FuzzerInjectionPoint(9);
        return f5;
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
try { v8.toString(); } catch (e) {}