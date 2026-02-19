
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [13059,1000,-1024,268435439,-1073741824,4294967295];

function F1(a3, a4) {

    if (!new.target) { throw 'must be called with new'; }

    const v5 = this.constructor;

    let v6;

    try { v6 = new v5(); } catch (e) {}

    try { new v5(F1, a3, this); } catch (e) {}

    for (let v8 = 0; v8 < 5; v8++) {

        for (const v9 in v0) {

            try { new Int32Array(2, v8); } catch (e) {}

        }

        /.Rr\p{Nd}/dvs;

        const v28 = {

            toString(a15, a16, a17, a18) {

                function f19(a20, a21, a22, a23) {

                    const v25 = ({ ...this }).testRunner;

                    return v25.quit(v25, v6, v25);

                }

                f19();

                return this;

            },

        };

        v28.toString();

    }

}

new F1();