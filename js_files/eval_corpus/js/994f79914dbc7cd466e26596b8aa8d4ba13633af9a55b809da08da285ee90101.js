
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        function F8() {

            if (!new.target) { throw 'must be called with new'; }

        }

        const v17 = {

            p(a11, a12) {

                Proxy(F8);

                const t0 = "-11";

                delete t0?.length;

                let v16 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);

                return f0;

            },

        };

        v17.p();

        const v20 = v17["p"]();

        try { v20(8661n); } catch (e) {}

        const t17 = [1,1084355500,65535,4294967295,2,-60688,10000];

        const v23 = t17();

        Uint8ClampedArray();

        for (const v27 in "2") {

            try {

                let v30;

                try { v30 = Int32Array.join(); } catch (e) {}

                function f32() {

                    const v34 = (4n <= 4n) && v30;

                    v34 ?? v34;

                    return v27;

                }

                f32();

                f32();

                %OptimizeFunctionOnNextCall(f32);

                f32();

            } catch(e39) {

            } finally {

                try {

                const t0 = "MIN_VALUE";

                t0("2");

                } catch (e) {}

            }

            v23(1994075553);

        }

        return a1;

    }

    ("p").search(f4);

    return f0;

}

const v47 = new Worker(f0, { type: "function" });

v47.getMessage();