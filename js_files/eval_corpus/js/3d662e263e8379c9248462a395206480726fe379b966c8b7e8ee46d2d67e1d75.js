
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor(constructor, constructor, constructor, constructor, constructor).Float16Array;

const v6 = new SharedArrayBuffer(v2, { maxByteLength: 1024 });

const v7 = new v2(v6);

function F8(a10, a11, a12, a13) {

    if (!new.target) { throw 'must be called with new'; }

    ({}).constructor.keys(v7);

}

new F8(F8, v6, v6, v2);