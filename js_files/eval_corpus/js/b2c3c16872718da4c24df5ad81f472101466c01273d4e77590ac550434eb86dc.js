
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    set h(a2) {

    }

}

function f6() {

    const v20 = {

        p(a8, a9) {

            let v10;

            try { v10 = a8.p(); } catch (e) {}

            function f11() {

                return this;

            }

            function f12() {

                function f13(a14) {

                    new f11();

                    return f13;

                }

                const t10 = f13.call(C0, v10);

                return t10();

            }

            f12();

            f12();

            return this;

        },

    };

    let v22;

    try { v22 = WeakMap(C0); } catch (e) {}

    const t27 = this.SyntaxError;

    t27(this, f6);

    const v26 = this.d8;

    const v27 = v26.debugger;

    const v28 = v27.enable(v22, v22, v27);

    const v29 = v28 ?? v28;

    v29 ?? v29;

    const v31 = v20.p();

    const v32 = v31.p();

    v32.__lookupSetter__(v32);

    const v35 = v31.p(v31).p;

    const v36 = v35.apply;

    try { v36(); } catch (e) {}

    let v38;

    try { v38 = v35(v31); } catch (e) {}

    const v40 = 1073741823 != 1073741823;

    v40 && v40;

    for (const v43 of "execution") {

        v43.localeCompare(v26);

        const v45 = {};

        class C46 {

        }

        function f47(a48, a49) {

            return a48;

        }

        class C51 extends null {

        }

        const v68 = {

            toString(a53, a54, a55, a56) {

                try { this.toString("execution", "execution", BigUint64Array, a56); } catch (e) {}

                try { a56.p(); } catch (e) {}

                function f59(a60, a61, a62, a63) {

                    const v65 = ({ ...this }).testRunner;

                    v65.quit("execution", v65, v45, v43);

                    return v38;

                }

                f59();

                return f59;

            },

        };

        v68.toString(v20, "symbol", 1058, v20);

    }

    return BigUint64Array;

}

f6();