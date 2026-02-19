
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    class C5 extends Array {

        2 = -9223372036854775808;

    }
FuzzerInjectionPoint(6);
    const v6 = new C5();
FuzzerInjectionPoint(7);
    v6.includes(NaN);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F1();