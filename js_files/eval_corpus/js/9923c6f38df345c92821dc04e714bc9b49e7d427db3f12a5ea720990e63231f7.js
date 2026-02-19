
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [,,];

const v2 = [v1,v1,,];

class C3 {

    c = v2;

    constructor(a5, a6) {

        function f7(a8, a9) {

        }

        const v12 = [a6];

        new Worker(f7, { arguments: v12, type: "function" });

    }

}

const v15 = new C3();

new C3(v1, v15);

class C17 {

}

function f18(a19, a20, a21) {

}