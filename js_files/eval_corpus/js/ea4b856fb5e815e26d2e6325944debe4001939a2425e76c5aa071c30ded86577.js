
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    return 10830 != undefined;

}

const v5 = this.Float16Array;

const v10 = new SharedArrayBuffer(257, { maxByteLength: 65537 });

const v12 = new Float64Array(v10);

function f13() {

    return f1;

}

Object.defineProperty(v12, "valueOf", { configurable: true, enumerable: true, get: f13 });

v12[8] = v12;

const v14 = new v5(v10);

v14.set(v12);