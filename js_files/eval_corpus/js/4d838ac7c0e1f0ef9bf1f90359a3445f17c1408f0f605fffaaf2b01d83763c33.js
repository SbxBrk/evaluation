
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F4(a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f7(a8) {
FuzzerInjectionPoint(4);
        new SharedArrayBuffer(3879, { maxByteLength: 7 });
FuzzerInjectionPoint(5);
        return F4;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    a6.toString = f7;
FuzzerInjectionPoint(8);
    this.propertyIsEnumerable(a6);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
/Z()D{z}?/mdi;
FuzzerInjectionPoint(11);
try { new F4(F4); } catch (e) {}
FuzzerInjectionPoint(12);