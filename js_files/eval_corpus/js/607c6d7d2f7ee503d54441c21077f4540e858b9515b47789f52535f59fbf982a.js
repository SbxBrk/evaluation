
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int8Array();

class C2 {

}

const v3 = new C2();

function f4() {

    return v1;

}

Object.defineProperty(v3, "toJSON", { configurable: true, enumerable: true, get: f4 });

function f5(a6, a7, a8) {

    return a6;

}

const v11 = ["function",f5,v3];

new Worker(f5, { arguments: v11, type: "function" });