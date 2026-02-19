
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C4 {

    constructor(a6, a7) {
FuzzerInjectionPoint(3);
        const v9 = new Date(a6);
FuzzerInjectionPoint(4);
        return v9;
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v10 = new C4();
FuzzerInjectionPoint(8);
const v11 = new C4();
FuzzerInjectionPoint(9);
try { v11.setMinutes(-9223372036854775808n); } catch (e) {}
FuzzerInjectionPoint(10);
function F13(a15, a16, a17, a18) {
FuzzerInjectionPoint(11);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
    try { a17.setFullYear(a17, a15, 573862550n); } catch (e) {}
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new F13("function", "bigint", v10);