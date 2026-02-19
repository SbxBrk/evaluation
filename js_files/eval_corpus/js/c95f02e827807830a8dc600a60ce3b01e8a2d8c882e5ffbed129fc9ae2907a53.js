
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        const v5 = {};

        const v6 = [NaN,0.7158229625877318,Infinity,-714130.8683171929,3.0,89.88312061607235,1000000000000.0,Infinity];

        const v9 = new Int16Array(64);

        const v10 = [-9007199254740992,-46248,-1896482523,-50735,2147483649,-13,1414551380];

        const v11 = [-2147483647,45513,268435440,-366628631,-536870912];

        function f12(a13, a14) {

            try { a13.keys(); } catch (e) {}

            let v16;

            try { v16 = a13.toString(); } catch (e) {}

            try { v16.blink(); } catch (e) {}

            const v18 = a14?.forEach;

            v18.name;

            let v20;

            try { v20 = v18(f12); } catch (e) {}

            v20 ?? v20;

            const v24 = {

                [a13]: v11,

                a: v11,

                c: v10,

                n(a23) {

                    return a13;

                },

            };

            return f12;

        }

        const v25 = f12.toString;

        let v26;

        try { v26 = v25(); } catch (e) {}

        Uint16Array(v9, v6, 64, Uint16Array);

        const v37 = {

            p(a30) {

            },

            p(a32, a33) {

                v26 ?? a33[0];

                let v36 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);

            },

        };

        for (const v38 in v37) {

        }

    }

    for (let v39 = 0; v39 < 5; v39++) {

        ("p").search(f4);

    }

}

const v45 = new Worker(f0, { type: "function" });

v45.getMessage();