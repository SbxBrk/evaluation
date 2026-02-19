
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    c = 10000;

    127 = 15;

}

new C3();

function F5() {

    if (!new.target) { throw 'must be called with new'; }

}

function f8(a9, a10) {

}

F5.constructor;

function f12(a13, a14) {

    let v15 = new WebAssembly.Global({ value: "i64", mutable: false }, -2056908801n);

    F5 in v15;

}

new BigUint64Array();

const v22 = [];

new Worker(f12, { arguments: v22, type: "function" });

f8();

function f26(a27, a28) {

}

const v31 = { type: "function" };