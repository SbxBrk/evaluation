
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        function F5(a7) {

            if (!new.target) { throw 'must be called with new'; }

            this.a = a7;

        }

        const v8 = new F5(F5);

        function f10(a11, a12, a13) {

            v8.a;

            const v15 = new F5(6.730414432761006e+307);

            return v15;

        }

        const v16 = f10(f0, f10, a3);

        f10(a2, v16, v16);

        f10();

        return a3;

    }

    f4();

    f4();

    return f4();

}

const v25 = new Worker(f0, { type: "function" });

v25.getMessage();