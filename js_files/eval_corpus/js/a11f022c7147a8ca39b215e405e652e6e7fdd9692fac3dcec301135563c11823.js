
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 128;
FuzzerInjectionPoint(2);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
    v0 <<= v1;
FuzzerInjectionPoint(4);
    v1++;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = [9007199254740990,-65537,65536];
FuzzerInjectionPoint(7);
function F6(a8, a9, a10, a11) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    ("undefined").localeCompare(("undefined").constructor.fromCharCode(1, 4294967296, F6, a11));
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F6(v5, v5, 64, v0);
FuzzerInjectionPoint(12);