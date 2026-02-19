
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = ("63515").constructor.fromCodePoint(216);

function f4(a5, a6) {

    return v3;

}

const v7 = [v3,v3,v3,v3];

v7[Symbol.toPrimitive] = f4;

const v10 = { [v7]: v7 };

class C11 {

    9 = v10;

}

const v12 = new C11();

function f13(a14, a15) {

    return a14;

}

const v18 = [v12];

new Worker(f13, { arguments: v18, type: "function" });