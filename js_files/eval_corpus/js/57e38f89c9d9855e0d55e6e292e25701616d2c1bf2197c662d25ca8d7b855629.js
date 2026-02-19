
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 128;
FuzzerInjectionPoint(2);
for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
    v1 <<= v2;
FuzzerInjectionPoint(4);
    v2++;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = [9007199254740990,-65537,65536];
FuzzerInjectionPoint(7);
function F7(a9, a10, a11, a12) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    ("undefined").constructor.fromCharCode(a12, 4294967296, 1753, a12).normalize();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F7(v6, v6, 64, v1);
FuzzerInjectionPoint(12);