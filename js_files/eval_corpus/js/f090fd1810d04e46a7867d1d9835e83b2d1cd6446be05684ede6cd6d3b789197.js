
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4() {

    function f5(a6) {

        class C8 {

        }

        function f9(a10, a11, a12) {

            const v13 = [0.47449828759740453];

            /abc?/musg;

            function f15(a16, a17) {

                ({ __proto__: v13 }).slice(268435440n, v13);

                eval(a10, C8);

            }

            f15();

        }

        -a6;

    }

    const v26 = [];

    new Worker(f5, { arguments: v26, type: "function" });

    return f4;

}

f4();

const v31 = /\u{12345}\u{23456}/dvi;

function f32(a33, a34) {

}

v31.toString = f32;