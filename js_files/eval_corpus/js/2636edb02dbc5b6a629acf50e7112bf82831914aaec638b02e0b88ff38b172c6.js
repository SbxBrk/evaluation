
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
("536870889").concat;

function f2(a3, a4, a5) {

    function f7(a8) {

    }

    this.onmessage = f7;

}

new Worker(f2, { type: "function" });

function f13() {

}

class C14 {

}

gc();