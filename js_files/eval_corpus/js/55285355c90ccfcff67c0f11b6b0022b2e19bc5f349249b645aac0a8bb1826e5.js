
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [NaN,-4.0];

function* f2(a3, a4, a5) {

    const v6 = [0.4070527772705903,397.4584113997089,-2.2250738585072014e-308,-0.0,-488606.70983021316,1000000000000.0];

    const v7 = a5.toString(f2, a3, a3, v6);

    for (let v8 = 0; v8 < 5; v8++) {

        v8--;

        const v10 = /Z()D{z}?/mdi;

        const v11 = { ...v6 };

        function f12(a13, a14) {

            return Int16Array;

        }

        f12(v0, v7);

        using v16 = v11;

        yield v10;

        ({"b":a4,"d":Int16Array,"h":a5,} = v11);

    }

    function F18() {

        if (!new.target) { throw 'must be called with new'; }

    }

    F18();

    for (let [i27, i28] = (() => {

            function f22(a23, a24, a25) {

            }

            return [0, 4294967296];

        })();

        i27;

        ) {

    }

    function f33(a34, a35, a36, a37) {

        return a34;

    }

    f33();

    return f33;

}

const v39 = f2(v0, f2, v0);

let v40;

try { v40 = v39.toArray(); } catch (e) {}

%OptimizeMaglevOnNextCall(f2);

f2(v39, v40, v40);