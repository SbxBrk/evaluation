
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f4(a5) {
FuzzerInjectionPoint(4);
        new SharedArrayBuffer(BigInt64Array, { maxByteLength: this });
FuzzerInjectionPoint(5);
        return a5;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    a3.toString = f4;
FuzzerInjectionPoint(8);
    this.propertyIsEnumerable(a3);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
try { new F1(F1); } catch (e) {}
FuzzerInjectionPoint(11);