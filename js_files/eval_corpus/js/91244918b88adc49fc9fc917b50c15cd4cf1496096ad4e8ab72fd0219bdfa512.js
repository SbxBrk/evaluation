
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -1;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
const v4 = [9007199254740990,-65537,65536];
FuzzerInjectionPoint(4);
function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    ("undefined").localeCompare(("undefined").constructor.fromCharCode(1, 4294967296, F5, a10));
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F5(v4, v4, 64, v0);
FuzzerInjectionPoint(9);