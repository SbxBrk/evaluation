
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [8.036341731276188,-563964.292086858];
FuzzerInjectionPoint(2);
const v9 = {

    toString(a2, a3) {
FuzzerInjectionPoint(4);
        function f6() {
FuzzerInjectionPoint(5);
            return v0;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        Object.defineProperty(Int32Array, "minimumSignificantDigits", { configurable: true, enumerable: true, get: f6 });
FuzzerInjectionPoint(8);
        (6).toLocaleString("number", Int32Array);
FuzzerInjectionPoint(9);
        return a2;
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
try { v9.toString(); } catch (e) {}