
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f5(a6) {

        return Uint16Array.prototype;

    }

    this.constructor = f5;

    function f9() {

        const v11 = constructor(constructor, f9, a3);

        function f12(a13, a14) {

            return f12;

        }

        v11.constructor = f12;

        return f0;

    }

    const t13 = ({ get: f9 }).get;

    return t13(f9, f0);

}

const v21 = new Worker(f0, { type: "function" });

v21.getMessage();