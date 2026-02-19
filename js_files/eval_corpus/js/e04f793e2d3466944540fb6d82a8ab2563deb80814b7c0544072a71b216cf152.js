
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    return 13;

}

const v6 = new ArrayBuffer(16, { maxByteLength: 164 });

const v8 = new Float32Array(v6);

v8.valueOf = f1;

v8[2] = v8;

const t7 = this.Float16Array;

new t7(v8);