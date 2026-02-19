
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {

    const v16 = {

        p(a5, a6) {

            try { a5.p(); } catch (e) {}

            function f8() {

                return BigUint64Array;

            }

            function f9() {

                function f10(a11) {

                    return f8.constructor();

                }

                return f10.call(a6, 1058, f8);

            }

            f9();

            f9();

            return this;

        },

    };

    v16.p();

    const v20 = this.d8.debugger;

    v20.enable(v20);

    const v22 = v16.p();

    const v23 = v22.p();

    v22.p(v16, 1058);

    const v25 = v22.p();

    v25.p();

    const v27 = v25.p;

    v27(BigUint64Array, v16);

    v27(v25);

    v27(v22);

    const v48 = {

        toString(a33, a34, a35, a36) {

            try { this.toString("execution", "execution", BigUint64Array, a36); } catch (e) {}

            a36.p();

            function f39(a40, a41, a42, a43) {

                ({ ...this }).testRunner.quit();

                return "symbol";

            }

            return f39(f3, a36, v27, BigUint64Array);

        },

    };

    v48.toString(v16, "symbol", 1058, v16);

    return v23;

}

f3();