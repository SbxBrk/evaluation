
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C11 {

    d;

}

const v12 = new C11();

function f39(a40, a41) {

    function f43(a44) {

        a44[2071] = a40;

    }

    const v47 = {};

}

const v52 = [WeakMap,v12];

new Worker(f39, { arguments: v52, type: "function" });