
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [246485.18489765516,2.2250738585072014e-308,1000000000.0,0.11145293046890059];

const v1 = [-1000000000000.0,-1000000.0,-8.132611668311862,-3.0,245.89097658180094,-2.2250738585072014e-308,85553.2206577363];

class C3 {

}

function f4(a5, a6, a7) {

    function f8(a9) {

        const v13 = d8.test;

        const v14 = v13.FastCAPI;

        const v15 = C3.__proto__;

        const v16 = new v14();

        try { v1.flat(-2147483648); } catch (e) {}

        function F18(a20, a21) {

            if (!new.target) { throw 'must be called with new'; }

            this.d = v15;

        }

        new F18(v0, a9);

        v16.enforce_range_compare_u32(0, 512);

        return v13;

    }

    %OptimizeFunctionOnNextCall(f8);

    f8();

    return a7;

}

f4();

f4();