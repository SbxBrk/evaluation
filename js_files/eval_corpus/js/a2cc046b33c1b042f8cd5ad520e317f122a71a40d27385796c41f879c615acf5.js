
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-3.0,1.6143302367952102e+308,2.0,-3.0,1000000000.0,-378501.82420159027,4.0,1000000000.0,-436.6493832501486,2.0];

function* f1(a2, a3, a4) {

    const v5 = {};

    function f6() {

        function f7() {

            return v5;

        }

        a3[5] = f7;

        return v5;

    }

    function f8(a9) {

        return f6;

    }

    Object.defineProperty(v5, Symbol.dispose, { enumerable: true, get: f6, set: f8 });

    using v12 = v5;

    return v12;

}

const v13 = f1();

try { v0.splice(...v13); } catch (e) {}