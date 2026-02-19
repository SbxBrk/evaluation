
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ("63515").constructor.fromCodePoint("63515");

function f3(a4, a5) {

    return v2;

}

const v6 = [];

v6[Symbol.toPrimitive] = f3;

const v9 = { [v6]: v6 };

class C10 {

    9 = v9;

}

const v11 = new C10();

function f12(a13, a14) {

    return a13;

}

const v17 = [v11];

new Worker(f12, { arguments: v17, type: "function" });