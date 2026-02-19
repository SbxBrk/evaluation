
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    function f2(a3, a4, a5, a6) {

    }

    new Int8Array(3);

    new Float32Array(7);

    new Float64Array(15);

    const v16 = { 2027: "512" };

    v16[2027] = v16;

    const v20 = {

        [-4.671966345529839e+307](a19) {

            return -4.671966345529839e+307;

        },

    };

    return v20;

}

const v21 = f1();

const v22 = f1();

class C23 {

    9 = v21;

    [f1] = v22;

}

const v24 = new C23();

function f25(a26, a27) {

    function f29(a30) {

        f1();

        f1();

        %OptimizeFunctionOnNextCall(f1);

        f1(f1);

    }

    this.onmessage = f29;

    this[1329] = this;

}

const v36 = [v24];

new Worker(f25, { arguments: v36, type: "function" });