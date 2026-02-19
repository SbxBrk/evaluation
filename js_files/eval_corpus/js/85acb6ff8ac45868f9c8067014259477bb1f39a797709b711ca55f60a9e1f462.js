
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    function f2(a3) {

    }

    this.onmessage = f2;

    gc();

}

new Worker(f0, { type: "function" });

const v11 = this.console;

v11.profileEnd();

class C14 extends Set {

}

v11.profile();