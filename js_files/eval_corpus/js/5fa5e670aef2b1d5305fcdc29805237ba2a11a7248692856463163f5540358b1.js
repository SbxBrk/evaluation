
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

const v3 = F0 - 10;

const v6 = constructor().Float16Array;

const v11 = new SharedArrayBuffer(9, { maxByteLength: 1024 });

const v12 = new v6(v11);

v12.indexOf(v3);