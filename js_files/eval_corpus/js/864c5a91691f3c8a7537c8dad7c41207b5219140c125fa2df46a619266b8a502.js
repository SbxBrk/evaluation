
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[0.5645411868943339,9.942204927415066,-1000000000.0,5.0,630.0225286219506,-1.0,-4.2262575101096616,1.7976931348623157e+308];

[2.0,NaN,-2.220446049250313e-16];

[0.6463936099684137,2.220446049250313e-16,-1e-15];

new Int32Array();

new BigInt64Array();

new Int32Array();

const v15 = `

    [3.0,Infinity,0.7150315573430908,1.4759244855242255e+308,185.23721593463506,-820.6638696976869];

    function f17(a18, a19) {

        JSON.stringify();

    }

    function f22(a23, a24, a25) {

        for (let [i39, i40] = (() => {

                constructor().performance.measureMemory();

                function f31(a32) {

                    function f33(a34) {

                        return a34;

                    }

                    Symbol[Symbol] = f33;

                    Symbol[Symbol] = Symbol;

                    Symbol[Symbol] = Symbol;

                    const v37 = {

                        [Symbol]() {

                        },

                    };

                    return v37;

                }

                return [0, 10];

            })();

            i40;

            (() => {

                SharedArrayBuffer.byteLength;

                String.fromCodePoint();

                let v49 = 0;

                do {

                    v49++;

                } while (v49 < 23683)

                this.console.profile();

                i40--;

            })()) {

        }

    }

    new Worker(f22, { type: "function" });

`;

eval(v15).getMessage();