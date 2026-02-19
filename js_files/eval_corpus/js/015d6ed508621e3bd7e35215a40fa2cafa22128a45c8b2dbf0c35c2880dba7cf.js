
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Symbol.for();

function f2() {

    const v9 = {

        p(a4, a5) {

            Symbol.for(Symbol.toPrimitive.description);

            return this;

        },

    };

    const v10 = v9.p(f2, v9, v9, v9, Symbol);

    for (let i13 = 0, i14 = 10; i14; i14--) {

    }

    for (const v21 of "execution") {

        null ?? null;

        const v40 = {

            toString(a25, a26, a27, a28) {

                let v29;

                try { v29 = this.toString(v10); } catch (e) {}

                a25.p();

                function f31(a32, a33, a34, a35) {

                    ({ ...this }).testRunner.quit();

                    return v9;

                }

                f31("execution", v9, v29, v10);

                return v1;

            },

        };

        v40.toString();

    }

    return Symbol;

}

f2();