
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    #m(a4, a5, a6) {

    }

}

-4;

new Uint8Array();

function f15() {

    const v16 = [992.6031831380169,1000000.0,2.2250738585072014e-308,1.7976931348623157e+308,66.6818015136746,-1000000000.0,1000000000000.0,6.775584404055792,1000000000000.0];

    v16[2] = v16;

    try { new Symbol(); } catch (e) {}

    const v19 = Symbol.dispose;

    const v21 = {

        [v19]() {

        },

    };

    using v22 = v21;

    v22.b = v19;

    v22.b = v22;

    const v24 = { a: -4294967295, a: "53587" };

    v24.a;

    const v26 = [536870912,4];

    function f27() {

        function f28(a29) {

            return -9;

        }

        return f28;

    }

    Object.defineProperty(v26, "valueOf", { configurable: true, get: f27 });

    const v30 = v24.a;

    v30 + v30;

}

f15();

f15();

%OptimizeMaglevOnNextCall(f15);

f15();