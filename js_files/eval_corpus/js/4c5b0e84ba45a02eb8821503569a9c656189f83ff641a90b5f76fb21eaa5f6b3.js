
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int16Array();

try { (205).slice(); } catch (e) {}

class C6 extends Float32Array {

}

C6.length;

new C6();

function F9() {

    if (!new.target) { throw 'must be called with new'; }

}

function f11() {

}

Worker.e = Worker;

function f14(a15, a16, a17) {

    const v20 = {};

    typeof F9;

}

f14.length;

const v25 = { type: "function" };

let v26 = 30321;

v26--;

const v29 = Array();

new Worker(f14, v25);

new Worker(f11, { type: "function", type: "function", __proto__: v29 });