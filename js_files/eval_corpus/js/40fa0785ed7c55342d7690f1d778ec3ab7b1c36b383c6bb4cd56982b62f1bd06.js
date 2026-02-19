
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

const v1 = new C0();

const v2 = [6,-12,5,7492,8,-2];

v2.fill(v1);

function f4(a5) {

    return v1;

}

const v8 = [v2];

new Worker(f4, { arguments: v8, type: "function" });