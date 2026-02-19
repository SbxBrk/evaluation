
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
("dotAll").localeCompare([]);

const v3 = /i(x)(x)(x)(x)(x)(x)(x)(x)(x)(x)\11/dsgi;
FuzzerInjectionPoint(3);
function F4(a6, a7) {

    if (!new.target) { throw 'must be called with new'; }

    a6.g = a6;
FuzzerInjectionPoint(6);
    const v8 = a6.ignoreCase;
FuzzerInjectionPoint(7);
    const v9 = this.constructor;

    try { new v9(this); } catch (e) {}

    const v11 = a6.constructor;

    try { v11(a7, v8, v9); } catch (e) {}

}

new F4(v3);