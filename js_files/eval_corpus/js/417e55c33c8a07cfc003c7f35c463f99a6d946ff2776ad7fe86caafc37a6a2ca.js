
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(5);
            Object.defineProperty(a3, Symbol.toPrimitive, { configurable: true, enumerable: true, value: f2 });
FuzzerInjectionPoint(6);
            return a3 + a6;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        function f10() {
FuzzerInjectionPoint(9);
            return this;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        function f11(a12) {
FuzzerInjectionPoint(12);
            return F0;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        Object.defineProperty(f2, "valueOf", { configurable: true, enumerable: true, get: f10, set: f11 });
FuzzerInjectionPoint(15);
        f2(f2);
FuzzerInjectionPoint(16);
    } catch(e14) {
FuzzerInjectionPoint(17);
        e14.stack;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v16 = new F0();
FuzzerInjectionPoint(21);
const t20 = v16.constructor;
FuzzerInjectionPoint(22);
new t20();
FuzzerInjectionPoint(23);