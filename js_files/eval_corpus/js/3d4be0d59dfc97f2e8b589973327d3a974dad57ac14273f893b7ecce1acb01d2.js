
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    const v5 = {};
FuzzerInjectionPoint(4);
    const v6 = [197860115,57842,-14459,-16,1401784937,9223372036854775807,4,32684];
FuzzerInjectionPoint(5);
    function F7(a9, a10, a11, a12) {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
        a9[5] = a9;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v13 = new F7(v6);
FuzzerInjectionPoint(10);
    const v14 = v13.constructor;
FuzzerInjectionPoint(11);
    try { new v14(a3); } catch (e) {}
FuzzerInjectionPoint(12);
    const v16 = v5.constructor;
FuzzerInjectionPoint(13);
    v16.hasOwn(13, v0);
FuzzerInjectionPoint(14);
    v16.preventExtensions(a4);
FuzzerInjectionPoint(15);
    return F7;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f2(f2(v0, v0), 13);
FuzzerInjectionPoint(18);