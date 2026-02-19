
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static m(a5, a6) {

        this[2] = "D0";

    }

}

new C3();

const v10 = new C3();

const v11 = new C3();

function F12(a14, a15, a16, a17) {

    if (!new.target) { throw 'must be called with new'; }

    this.c = "D0";

    this.g = "D0";

    this.c = -8.488458622536882;

    this.b = v11;

}

const v18 = new F12("e", v10, v10);

new F12();

function f22() {

    function f23(a24, a25, a26) {

        function f28(a29) {

            a29[undefined] = a29;

        }

        this.onmessage = f28;

    }

    const v32 = [v18];

    new Worker(f23, { arguments: v32, type: "function" });

    const v35 = [11,-46062,11,8402];

    for (let v36 = 0; v36 < 5; v36++) {

        v35[v36];

    }

}

f22();

f22();