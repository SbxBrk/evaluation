
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

}

function f1() {

    const v31 = {

        [f0]: f0,

        n() {

            const v3 = f0 ^ this;

            const v7 = Math.asinh(this);

            const v8 = this << this;

            const v9 = +1.10446993050792e+308;

            Math.tanh(f1);

            const v11 = v9 && this;

            const v12 = v3 || v3;

            function F13(a15, a16, a17, a18) {

                if (!new.target) { throw 'must be called with new'; }

                let [v19,v20,v21] = a17;

                const v23 = new WeakMap();

                v23 % a15;

                a17 >= v19;

                this.c = a18;

                this.b = a16;

                this.d = v12;

            }

            new F13(v8, v11, v7, f0);

            new F13(29437, 29437, v11, v8);

            new F13(29437, v9, v3, f0);

            this[v12];

            Object.defineProperty(super[f0], "d", { writable: true, set: f0 });

            return this;

        },

        b: f0,

        d: f0,

    };

    return v31;

}

const v32 = f1();

v32.d;

[2.0,1.7976931348623157e+308,-196747.27997698344,1.7976931348623157e+308,-7.1139591904304105,5.0,0.042520155462520415,3.5803192810248046];

const v35 = [3.0,1000000000000.0,Infinity,1000000.0,1000000.0,-635.3114589750612,-1.7976931348623157e+308];

[0.8443747451266242,136.93785902209925,-745256.6249939003,2.220446049250313e-16,1000000.0,741.3332015078154];

v35[-2];

const v38 = f1();

const v39 = f1();

function F40(a42, a43) {

    if (!new.target) { throw 'must be called with new'; }

    this.e = v32;

    this.g = f1;

}

const v44 = new F40(v32, v39);

const v45 = new F40(v32, f1);

const v46 = new F40(v32, f1);

function f47(a48) {

    function f50(a51) {

        const v52 = {

            apply: f0,

            call: f0,

            get: f1,

            getOwnPropertyDescriptor: f0,

            getPrototypeOf: f0,

            has: f1,

            setPrototypeOf: f0,

        };

        new Proxy(v44, v52);

    }

    this.onmessage = f50;

    [-5.0,0.30119183947629935,-985440.1341218208,503.04902667956344,5.0,-713108.9802010206];

    [-1000.0,-3.0,NaN,0.1389153543507845,-1000.0];

    [1.7976931348623157e+308,-2.220446049250313e-16,-1000000.0,13593.089719771408,1.7976931348623157e+308,0.7582382573292696];

}

const v60 = [v46];

const v61 = { arguments: v60, type: "function" };

function f62(a63, a64, a65) {

    const v72 = {

        d: f0,

        ...v46,

        o(a67, a68) {

            const v69 = %WasmArray();

            const v71 = %WasmStruct();

            v32.valueOf = a64;

        },

        __proto__: a63,

    };

    return v72;

}

const v73 = f62(v32, v45, v38);

const v76 = new Float32Array(58);

function f77(a78, a79, a80) {

    function f82(a83) {

        for (let v84 = 0; v84 < 32; v84++) {

        }

    }

    typeof this;

}

const v89 = [v38,58,v73];

new Worker(f77, { arguments: v89, type: "function" });

class C92 {

}

Array();

function f95() {

    ("race").codePointAt(f95);

}

%OptimizeMaglevOnNextCall(f95);

f95();

v76.lastIndexOf(58);