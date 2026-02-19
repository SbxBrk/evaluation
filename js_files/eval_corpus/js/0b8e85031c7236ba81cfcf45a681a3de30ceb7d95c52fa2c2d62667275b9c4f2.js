
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(436);

const v4 = [2.0,0.0,-4.0,1.7976931348623157e+308,-Infinity,-1.7711996825261416e+308,1.7976931348623157e+308,2.2250738585072014e-308,-934187.265878425];

v4.unshift(v2);

const v6 = v4.toLocaleString();

function f7(a8, a9) {

    return a8;

}

const v12 = [Uint8Array,v6];

new Worker(f7, { arguments: v12, type: "function" });