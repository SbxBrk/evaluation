
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v8 = {

        p(a2, a3) {

            const v4 = `

                /\u{12345}\u{23456}/dvi;

            `;

            eval(v4);

            return this;

        },

    };

    const v9 = v8.p(v8);

    for (let i12 = 0, i13 = 10; i13; i13--) {

    }

    const v35 = {

        toString(a20, a21, a22, a23) {

            let v24;

            try { v24 = this.toString(v9); } catch (e) {}

            a20.p();

            function f26(a27, a28, a29, a30) {

                ({ ...this }).testRunner.quit(f0, f0, a29);

                return f0;

            }

            f26(v24, a21, a21, this);

            return this;

        },

    };

    v35.toString();

    return f0;

}

f0();