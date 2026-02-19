
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f6() {

    return "o";

}

new Set();

function F9(a11, a12, a13, a14) {

    if (!new.target) { throw 'must be called with new'; }

    this.h = "growable";

}

new F9("growable", "object", "u", "growable");

new F9("1024", "object", "1024", "1024");

new F9("o", "toTimeString", "growable", "o");

function f18(a19, a20) {

    return f18;

}

const v23 = { type: "function" };

new Worker(f18, v23);

function f26(a27, a28, a29) {

    return v23;

}

let v34 = new WebAssembly.Global({ value: "i32", mutable: true }, 6);

const v39 = new Worker(f26, { type: "function" });

v39.onmessage = Date;