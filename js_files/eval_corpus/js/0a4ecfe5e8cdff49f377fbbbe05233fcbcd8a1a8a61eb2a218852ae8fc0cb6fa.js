
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = String.fromCodePoint(1024);
FuzzerInjectionPoint(2);
const v4 = Array(1024);
FuzzerInjectionPoint(3);
v4.push(v2);
FuzzerInjectionPoint(4);
v4[512] = v2;
FuzzerInjectionPoint(5);
const v7 = JSON.stringify(v4);
FuzzerInjectionPoint(6);
function F8(a10, a11) {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    v7.normalize("NFKD");
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F8(Array, 1024);
FuzzerInjectionPoint(11);