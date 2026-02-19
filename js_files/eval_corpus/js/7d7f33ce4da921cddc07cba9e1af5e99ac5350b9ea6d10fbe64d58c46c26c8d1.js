
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(8);

let v3 = false;

class C4 extends Array {

    p(a6) {

        ++v3;

    }

}

function f8() {

    ([536870912,4])[1];

    return 8;

}

const v11 = f8();

f8();

%OptimizeMaglevOnNextCall(f8);

f8();

class C14 extends C4 {

    [v2] = C4;

    #n(a16, a17) {

    }

}

new C14();

new C14();

const v36 = {

    toString(a21, a22, a23, a24) {

        try { this.toString(a23, C14, a24, C14); } catch (e) {}

        a23--;

        function f27(a28, a29, a30, a31) {

            const v33 = ({ ...this }).testRunner;

            try { v33.quit(v33, a31, v33, v33, a21); } catch (e) {}

        }

        f27.arguments = f27;

        f27();

        return v11;

    },

};

v36.toString();