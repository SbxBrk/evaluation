
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C4 {

    get d() {

        WeakMap();

        return "p";

    }

    f;

}

function F8(a10, a11) {

    if (!new.target) { throw 'must be called with new'; }

}

function f12(a13, a14, a15) {

    function f16(a17, a18) {

        const v19 = {};

        function F20(a22) {

            if (!new.target) { throw 'must be called with new'; }

            this(a18, v19);

            for (let v24 = 0; v24 < 5; v24++) {

            }

            return a22;

        }

        F20();

        const t20 = 0;

        t20();

    }

    const v30 = { type: "function" };

    Object.defineProperty(v30, "arguments", { enumerable: true, value: a13 });

    new Worker(f16, v30);

}

f12();

f12();