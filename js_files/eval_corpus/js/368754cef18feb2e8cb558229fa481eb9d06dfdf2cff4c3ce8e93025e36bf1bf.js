
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    new Int32Array();

    function f3() {

        for (let v4 = 0; v4 < 5; v4++) {

        }

    }

    f3();

    const v11 = {

        [-4.671966345529839e+307](a8) {

        },

        set c(a10) {

        },

    };

    return v11;

}

const v12 = f0();

class C13 {

    [f0] = v12;

}

const v14 = new C13();

function f15(a16, a17) {

}

const v20 = [v14];

new Worker(f15, { arguments: v20, type: "function" });