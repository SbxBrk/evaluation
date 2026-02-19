
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /i(x)(x)(x)(x)(x)(x)(x)(x)(x)(x)\11/dsgi;
FuzzerInjectionPoint(2);
function F1(a3, a4) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v5 = this.constructor;
FuzzerInjectionPoint(5);
    let v6;
FuzzerInjectionPoint(6);
    try { v6 = new v5(this); } catch (e) {}
FuzzerInjectionPoint(7);
    v6 ?? a4;
FuzzerInjectionPoint(8);
    const v8 = a3.constructor;
FuzzerInjectionPoint(9);
    try { v8(); } catch (e) {}
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F1(v0);
FuzzerInjectionPoint(12);