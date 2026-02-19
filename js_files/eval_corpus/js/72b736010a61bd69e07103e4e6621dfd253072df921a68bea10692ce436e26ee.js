
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[1073741825,512,1308525583];

[4294967297,-4294967297,-7,1979794132,-16,257,-9223372036854775808,65537];

[-814672743,-709950522,-9007199254740990,-55012,1024,-1443245453,0,-9223372036854775808,-28039];

class C6 {

    static {

        this[this] = this;

        const v12 = new SharedArrayBuffer(9, { maxByteLength: 1073741824 });

        new Int32Array(v12);

        const v19 = /abc?/musg;

        const v20 = /ab\b\d\bcd/mvsgi;

        function f21(a22, a23) {

            a22.e = a22;

            const v24 = {};

            "string" + ("0").__proto__;

            v24[105];

            return v19;

        }

        const v28 = v19.__proto__;

        f21(v28);

        f21(v28);

        %OptimizeMaglevOnNextCall(f21);

        f21(v20);

    }

}

new C6();

new C6();

new C6();

const v35 = [-1318,6,2,2147483648];

const v36 = [-3.0,1.6143302367952102e+308,2.0,-3.0,1000000000.0,-378501.82420159027,4.0,1000000000.0,-436.6493832501486,2.0];

function* f37(a38, a39, a40) {

    const v41 = {};

    function f42(a43, a44) {

        return a43;

    }

    v41[Symbol.dispose] = f42;

    yield* v36;

    let [v47,v48,v49] = v35;

    using v50 = v41;

    function F51() {

        if (!new.target) { throw 'must be called with new'; }

    }

    function f53(a54) {

    }

    f53(F51);

    return v49;

}

v36.splice(...f37());

%OptimizeMaglevOnNextCall(f37);

f37();