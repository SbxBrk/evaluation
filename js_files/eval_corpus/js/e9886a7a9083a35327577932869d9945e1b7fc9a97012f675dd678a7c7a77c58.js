
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    const v4 = {};
FuzzerInjectionPoint(4);
    const v5 = [197860115,57842,-14459,-16,1401784937,9223372036854775807,4,32684];
FuzzerInjectionPoint(5);
    function F6(a8, a9, a10, a11) {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
        a8[5] = a8;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v12 = new F6(v5);
FuzzerInjectionPoint(10);
    const v13 = v12.constructor;
FuzzerInjectionPoint(11);
    v0.concat();
FuzzerInjectionPoint(12);
    try { new v13(a2); } catch (e) {}
FuzzerInjectionPoint(13);
    v4.constructor.preventExtensions(a3);
FuzzerInjectionPoint(14);
    return F6;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1(v0, v0);
FuzzerInjectionPoint(17);
f1(v0, v0);
FuzzerInjectionPoint(18);