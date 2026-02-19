
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /i(x)(x)(x)(x)(x)(x)(x)(x)(x)(x)\11/dsgi;

function F1(a3, a4) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }

    a3.ignoreCase;

    const v6 = this?.constructor;
FuzzerInjectionPoint(6);
    try { new v6(this); } catch (e) {}

    const v8 = a3.constructor;

    try { v8(); } catch (e) {}

}

new F1(v0);