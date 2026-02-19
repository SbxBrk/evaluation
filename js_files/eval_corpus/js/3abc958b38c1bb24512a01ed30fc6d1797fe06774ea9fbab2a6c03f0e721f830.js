
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/[xyz](?<a>)?/d["exec"]("exec");
FuzzerInjectionPoint(2);
const v3 = /i(x)(x)(x)(x)(x)(x)(x)(x)(x)(x)\11/dsgi;
FuzzerInjectionPoint(3);
function F4(a6, a7) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    a6.constructor.$1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F4(v3);
FuzzerInjectionPoint(8);