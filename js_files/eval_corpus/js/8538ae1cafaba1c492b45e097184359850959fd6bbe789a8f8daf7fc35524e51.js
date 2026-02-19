
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v3 = {

        set c(a2) {

        },

    };

    class C4 {

        toString(a6, a7) {

        }

    }

    const v8 = new C4();

    function f9(a10, a11, a12) {

    }

    function f13() {

        v8 != "";

    }

    return v3;

}

const v16 = f0();

class C17 {

    [f0] = v16;

}

const v18 = new C17();

function f19(a20, a21) {

}

const v24 = [v18];

new Worker(f19, { arguments: v24, type: "function" });