
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        return Uint32Array;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    Object.defineProperty(this, "toString", { configurable: true, value: f2 });
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v4 = new F0();
FuzzerInjectionPoint(9);
Int8Array.months = v4;
FuzzerInjectionPoint(10);
const t9 = constructor(v4, F0, constructor).Intl.DurationFormat;
FuzzerInjectionPoint(11);
const v10 = new t9();
FuzzerInjectionPoint(12);
try { v10.formatToParts(Int8Array); } catch (e) {}
FuzzerInjectionPoint(13);