
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}

const v2 = new C1();

function f3() {

    return 5;

}

function f4(a5) {

    return C1;

}

Object.defineProperty(v2, "toJSON", { enumerable: true, get: f3, set: f4 });

const v6 = [6,-12,5,7492,8,-2];

v6.fill(v2);

function f8(a9) {

    return v2;

}

new Worker(f8, { arguments: v6, type: "function" });