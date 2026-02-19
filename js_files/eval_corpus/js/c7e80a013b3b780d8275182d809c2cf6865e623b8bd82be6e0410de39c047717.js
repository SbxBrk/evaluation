
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {

    const v17 = {

        p(a5, a6) {

            try { a5.p(f3, a6); } catch (e) {}

            function f8() {

                return f8;

            }

            function f9() {

                function f10(a11) {

                    const v12 = new f8();

                    v12();

                    return f10;

                }

                f10();

            }

            f9();

            f9();

            return this;

        },

    };

    const v18 = v17.p(v17, v17);

    v18.p(v18);

    const v21 = 1073741823 != 1073741823;

    v21 && v21;

    for (const v24 of "execution") {

        const v27 = { execution: "async" };

        v27.execution;

        gc(v27);

        class C30 {

        }

        let v31 = -1.7976931348623157e+308;

        const v32 = v31--;

        v32 * v32;

        Number.isFinite(v31);

        new Uint16Array(1100);

        class C40 extends null {

        }

        const v55 = {

            toString(a42, a43, a44, a45) {

                function f46(a47, a48, a49, a50) {

                    const v52 = ({ ...this }).testRunner;

                    v52.quit("execution", v52, v27, v24);

                }

                f46(a42, v31);

                return f46;

            },

        };

        v55.toString(v17, "symbol", 1058, v17);

        v55.toString(gc);

    }

}

f3();

function f59(a60, a61) {

    return a60;

}