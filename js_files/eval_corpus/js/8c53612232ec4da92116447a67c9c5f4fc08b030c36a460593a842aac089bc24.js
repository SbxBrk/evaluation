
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
            a3 + a6;
FuzzerInjectionPoint(7);
            return this;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        function f10() {
FuzzerInjectionPoint(10);
            return F0;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        function f11(a12) {
FuzzerInjectionPoint(13);
            return a12;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        Object.defineProperty(f2, "valueOf", { configurable: true, enumerable: true, get: f10, set: f11 });
FuzzerInjectionPoint(16);
        f2(f2);
FuzzerInjectionPoint(17);
    } catch(e14) {
FuzzerInjectionPoint(18);
        e14.stack;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
new F0();
FuzzerInjectionPoint(22);