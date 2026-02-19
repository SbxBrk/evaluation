
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(3197);

const v5 = new Uint8Array(2728);

const v8 = new Float64Array(160);

const v9 = [1.2879017567805459e+308,-387688.8610555631,934892.4239307798,2.220446049250313e-16,2.255807001553565,-1000000000.0,2.2250738585072014e-308,Infinity,8.446432618766721,-1e-15];

const v10 = [3.986043539786672e+307,-1.7976931348623157e+308,-420.3886891232054,5.0,NaN];

[v8,v2,v5,[v5,160],v10];

function f13() {

    function f14() {

        delete v9[256];

    }

    new Worker(f14, { type: "function" });

}

const t12 = /QL(a)\1([^123]ab|c)/vgi;

t12[5] = -763100125n;

f13();

gc({ execution: "async", type: "minor" });

new BigUint64Array();

new BigInt64Array();

function f35(a36, a37, a38) {

}

f35();

%PrepareFunctionForOptimization(f35);

class C40 {

}

%OptimizeFunctionOnNextCall(f35);

f35();