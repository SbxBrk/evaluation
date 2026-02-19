
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = new F0();
FuzzerInjectionPoint(5);
class C3 {

    o(a5) {
FuzzerInjectionPoint(7);
        let v6 = 0;
FuzzerInjectionPoint(8);
        while (v6 < 30271) {

            v2 || a5;

            v6++;

        }
FuzzerInjectionPoint(12);
        return this;

    }

}
FuzzerInjectionPoint(15);
const v11 = new C3();
FuzzerInjectionPoint(16);
v11.o();
FuzzerInjectionPoint(17);
new C3();
FuzzerInjectionPoint(18);
new BigInt64Array();
FuzzerInjectionPoint(19);
const v19 = /Aa|bc/mdi;
FuzzerInjectionPoint(20);
v19.b = v19;