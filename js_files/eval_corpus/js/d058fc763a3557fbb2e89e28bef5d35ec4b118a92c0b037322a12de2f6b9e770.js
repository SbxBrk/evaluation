
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    let v8 = 1;
FuzzerInjectionPoint(4);
    v8--;
FuzzerInjectionPoint(5);
    const v12 = ("undefined").constructor.fromCharCode(v8, 4294967296, F2, a7);
FuzzerInjectionPoint(6);
    v12.replaceAll(v12);
FuzzerInjectionPoint(7);
    ("undefined").localeCompare(v12);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v15 = new F2(421002910, 4294967296, F2, 421002910);
FuzzerInjectionPoint(10);
const t9 = v15.constructor;
FuzzerInjectionPoint(11);
new t9(4294967296, 4294967296, 421002910, 421002910);
FuzzerInjectionPoint(12);