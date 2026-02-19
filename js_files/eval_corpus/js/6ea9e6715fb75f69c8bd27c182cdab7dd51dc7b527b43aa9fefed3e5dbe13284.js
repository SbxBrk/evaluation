
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Float16Array;

const v7 = new SharedArrayBuffer(256, { maxByteLength: 1024 });

const v8 = new v3(v7);

function F9(a11, a12, a13, a14) {

    if (!new.target) { throw 'must be called with new'; }

    ({}).constructor.keys(v8);

}

new F9();