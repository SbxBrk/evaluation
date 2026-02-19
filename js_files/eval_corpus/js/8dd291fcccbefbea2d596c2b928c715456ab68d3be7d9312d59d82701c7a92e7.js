
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    c = -2.2250738585072014e-308;

}

const v2 = new C1();

function f3(a4, a5) {

    function f7(a8) {

        new a8(a8, a8, this, a8, a8, ...this);

        return a8;

    }

    this.onmessage = f7;

    return a5;

}

const v12 = [v2];

new Worker(f3, { arguments: v12, type: "function" });