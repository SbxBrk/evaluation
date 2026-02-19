
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
v1.clear();
FuzzerInjectionPoint(3);
const v5 = -9223372036854775808n ^ -9223372036854775808n;
FuzzerInjectionPoint(4);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(6);
        const v13 = new Date();
FuzzerInjectionPoint(7);
        return v13;
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
const v14 = new C8(C8, v5);
FuzzerInjectionPoint(11);
function F15(a17, a18, a19, a20) {
FuzzerInjectionPoint(12);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
    try { a19.setUTCMinutes(573862550n); } catch (e) {}
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
new F15("function", "bigint", v14);