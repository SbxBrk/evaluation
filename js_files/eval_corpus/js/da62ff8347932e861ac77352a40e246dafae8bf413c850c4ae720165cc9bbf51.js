
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {

    if (!new.target) { throw 'must be called with new'; }

    const v5 = [2,5,-13,1,13,-4294967295,268435440,4294967297];

    v5.__proto__ = (2147483649).__proto__;

    const t4 = constructor(F1).Float16Array;

    new t4(v5);

}

new F1(2147483649, 2147483649);