
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v4 = new BigUint64Array(459);
FuzzerInjectionPoint(4);
    -v4[185];
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = new F0();
FuzzerInjectionPoint(7);
class C8 {

    static n(a10, a11) {
FuzzerInjectionPoint(9);
        this.prototype = this;
FuzzerInjectionPoint(10);
        a11.BYTES_PER_ELEMENT = a11;
FuzzerInjectionPoint(11);
        new this();
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
try { C8.n(C8, v7, v7, v7); } catch (e) {}