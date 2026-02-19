
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Float64Array();

const v5 = {};

gc();

function f8(a9, a10, a11) {

    function f12() {

        function f14() {

        }

        class C15 {

        }

        const v16 = new C15();

        const v19 = { [undefined]: v16 };

        class C20 {

        }

    }

    f12();

    const v25 = {

        [a9](a23, a24) {

        },

    };

}

function f26() {

    class C29 {

        static {

            function f31(a32) {

                try { a32.localeCompare(); } catch (e) {}

            }

            f31("Ye2");

        }

    }

    const v36 = 0.16096396259442836 & 0.16096396259442836;

    v36 | v36;

    const v39 = 13261n % 13261n;

    v39 << v39;

    ~13261n;

    const v42 = /(\p{gc=Nd}\P{Any}a?f?)/mudsg;

    function f45(a46, a47) {

        const v49 = Array();

        581 ?? 581;

        v49.constructor(13261n);

    }

    const v54 = f45.prototype.constructor(1000000000000.0, v42)[0];

    v54 > v54;

    const v56 = {};

}

new Worker(f26, { type: "function" });

f8();

f8();

%OptimizeFunctionOnNextCall(f8);

f8();