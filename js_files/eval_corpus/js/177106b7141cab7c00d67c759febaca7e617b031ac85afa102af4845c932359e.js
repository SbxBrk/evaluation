
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    return f0;

}

const v5 = new ArrayBuffer(1024, { maxByteLength: 1073741825 });

const t4 = this.Float16Array;

const v8 = new t4(v5, f0, f0);

v8.reverse();