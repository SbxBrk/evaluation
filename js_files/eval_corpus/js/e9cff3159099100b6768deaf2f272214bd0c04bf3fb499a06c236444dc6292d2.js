
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}

const v2 = new C1();

v2.toJSON = -1610657408;

const v3 = [6,-12,5,7492,8,-2];

v3.fill(v2);

function f5(a6) {

    return -1610657408;

}

const v9 = [v3];

new Worker(f5, { arguments: v9, type: "function" });