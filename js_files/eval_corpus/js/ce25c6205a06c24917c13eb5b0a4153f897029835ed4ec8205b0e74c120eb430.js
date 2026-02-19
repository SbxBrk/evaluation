
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = /i(x)(x)(x)(x)(x)(x)(x)(x)(x)(x)\11/dsgi;
FuzzerInjectionPoint(2);
function F3(a5, a6) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v7 = this?.constructor;
FuzzerInjectionPoint(5);
    try { new v7(this); } catch (e) {}
FuzzerInjectionPoint(6);
    a6 ?? a6;
FuzzerInjectionPoint(7);
    const v10 = a5.constructor;
FuzzerInjectionPoint(8);
    v10.$1;
FuzzerInjectionPoint(9);
    try { v10(this, this); } catch (e) {}
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F3(v2);
FuzzerInjectionPoint(12);