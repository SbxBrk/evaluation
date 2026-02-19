
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [9007199254740990,-65537,65536];
FuzzerInjectionPoint(2);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    ("undefined").localeCompare(("undefined").constructor.fromCharCode(1, 4294967296, F4, a9));
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v15 = new F4(v3, v3, 64, -1);
FuzzerInjectionPoint(7);
const t6 = v15.constructor;
FuzzerInjectionPoint(8);
new t6(64);
FuzzerInjectionPoint(9);