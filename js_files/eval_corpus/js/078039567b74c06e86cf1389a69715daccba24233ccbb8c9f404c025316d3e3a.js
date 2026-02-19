
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [2.0,0.0,-4.0,1.7976931348623157e+308,-Infinity,-1.7711996825261416e+308,1.7976931348623157e+308,2.2250738585072014e-308,-934187.265878425];

const v2 = v1.toLocaleString();

function f3(a4, a5) {

    return v1;

}

const v8 = [Uint8Array,v2];

new Worker(f3, { arguments: v8, type: "function" });