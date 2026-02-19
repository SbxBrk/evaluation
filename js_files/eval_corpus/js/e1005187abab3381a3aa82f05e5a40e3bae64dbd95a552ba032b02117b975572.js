
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f0(a1, a2, a3) {

    for (let i6 = 0, i7 = 10; i7;) {

        const v12 = /Z()D{z}?/mdi;

        const v13 = {};

        function f14(a15, a16) {

            return v13;

        }

        using v17 = v13;

        yield v12;

    }

    function F19() {

        if (!new.target) { throw 'must be called with new'; }

    }

    return F19();

}

const v22 = f0();

try { v22.toArray(f0, v22, v22); } catch (e) {}

%OptimizeMaglevOnNextCall(f0);

f0(v22, f0, f0);