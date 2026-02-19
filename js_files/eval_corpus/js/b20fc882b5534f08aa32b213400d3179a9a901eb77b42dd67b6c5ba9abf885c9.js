
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    const v7 = new SharedArrayBuffer(118, { maxByteLength: 118 });
FuzzerInjectionPoint(5);
    return v7.grow(1829434084);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
C1.constructor = f2;
FuzzerInjectionPoint(8);
const v9 = C1.constructor;
FuzzerInjectionPoint(9);
try { v9(); } catch (e) {}