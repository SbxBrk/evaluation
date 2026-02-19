
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            sticky.add(f5);
FuzzerInjectionPoint(6);
        } catch(e8) {
FuzzerInjectionPoint(7);
            e8.stack;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return F0;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    BigInt64Array[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(12);
    const v13 = new ArrayBuffer(a3, this);
FuzzerInjectionPoint(13);
    const v15 = new DataView(v13);
FuzzerInjectionPoint(14);
    try { v15.setInt16(BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new F0(F0, F0);
FuzzerInjectionPoint(17);