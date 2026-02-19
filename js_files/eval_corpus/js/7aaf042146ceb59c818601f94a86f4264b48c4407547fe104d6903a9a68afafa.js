
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = String.fromCodePoint(65536);
FuzzerInjectionPoint(2);
const v4 = Array(65536);
FuzzerInjectionPoint(3);
v4[512] = v2;
FuzzerInjectionPoint(4);
const v6 = JSON.stringify(v4);
FuzzerInjectionPoint(5);
function F7(a9, a10) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    v6.normalize("NFKD");
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F7();
FuzzerInjectionPoint(10);