
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v8 = {

    n(a1, a2) {
FuzzerInjectionPoint(3);
        function f3() {
FuzzerInjectionPoint(4);
            return this;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        function f4(a5) {
FuzzerInjectionPoint(7);
            return a5;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        const v7 = Symbol.toPrimitive;
FuzzerInjectionPoint(10);
        Object.defineProperty(this, v7, { configurable: true, get: f3, set: f4 });
FuzzerInjectionPoint(11);
        return v7;
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
function f9() {
FuzzerInjectionPoint(15);
    return v8;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
Object.defineProperty(v8, Symbol.toPrimitive, { enumerable: true, value: f9 });
FuzzerInjectionPoint(18);
try { v8.n(Symbol, Symbol, Symbol); } catch (e) {}