
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = String.fromCodePoint(1024);
FuzzerInjectionPoint(2);
const v5 = Array(65536);
FuzzerInjectionPoint(3);
v5[512] = v3;
FuzzerInjectionPoint(4);
const v7 = JSON.stringify(v5);
FuzzerInjectionPoint(5);
function F8(a10, a11) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    v7.normalize("NFKD");
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F8(F8, Array);
FuzzerInjectionPoint(10);