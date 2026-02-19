
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {

    a5 >>> a5;

    const v23 = {

        set f(a8) {

            const v10 = Symbol.dispose;

            const v12 = {

                value: f3,

                [v10]() {

                    return v10;

                },

            };

            using v13 = v12;

        },

        m(a15) {

            this ^ a4;

            return -3.8707776341604516;

        },

        c: 756377.0868954591,

        p(a19, a20) {

            try { new a20(this, a4, a20, a4, a4); } catch (e) {}

            a20?.b;

            return this;

        },

        a: 756377.0868954591,

    };

    v23.c;

    return v23;

}

f3.length;

f3(756377.0868954591, 756377.0868954591);

f3(499.1197674624391, -3.8707776341604516);

f3(756377.0868954591, -3.8707776341604516);

[1000000.0,0.6258217270854279,224.09889208595268,8.894745397671628,1.3042842482919632e+306,-769.1254994347992,4.27906868114374e+307,742.2486335607034,77616.69828566769];

const v30 = [-Infinity];

[NaN,2.220446049250313e-16,1.2781220399183861e+308];

[268435456,9,-61280];

gc({ execution: "sync", type: "minor" });

const v38 = [1073741823,12,1073741823,12];

[256,-9007199254740990,2147483647,-7];

const v40 = [-1000000000000.0];

function f41(a42) {

    let v44;

    try { v44 = Promise.allSettled(v38); } catch (e) {}

    try { v44.then(v30, v44); } catch (e) {}

    const v46 = Promise.all(v40);

    const v47 = v46?.then;

    try { new v47(v46, a42); } catch (e) {}

    return f41;

}

try { f41(499.1197674624391); } catch (e) {}

function* f50(a51, a52, a53, a54) {

}