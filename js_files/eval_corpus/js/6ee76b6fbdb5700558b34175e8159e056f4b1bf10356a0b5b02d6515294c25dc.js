
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Uint16Array.toString = f0;
FuzzerInjectionPoint(5);
const v3 = constructor();
FuzzerInjectionPoint(6);
const v4 = v3.Intl;
FuzzerInjectionPoint(7);
function f5() {
FuzzerInjectionPoint(8);
    function f6() {
FuzzerInjectionPoint(9);
        Object.defineProperty(v3, Uint16Array, { configurable: true, enumerable: true, get: f0 });
FuzzerInjectionPoint(10);
        return f6;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f6;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
function f7(a8) {
FuzzerInjectionPoint(15);
    return f7;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
Object.defineProperty(v4, Symbol.toPrimitive, { get: f5, set: f7 });
FuzzerInjectionPoint(18);
const v11 = v4.DateTimeFormat;
FuzzerInjectionPoint(19);
const v12 = v11(v11, v11, v3, v11, v3);
FuzzerInjectionPoint(20);
try { v12.formatRangeToParts(v4, v11); } catch (e) {}
FuzzerInjectionPoint(21);