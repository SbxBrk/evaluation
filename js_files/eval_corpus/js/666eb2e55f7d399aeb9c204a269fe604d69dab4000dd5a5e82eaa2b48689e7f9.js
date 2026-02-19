
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-683072.4528491637,-1000.0,-1.5469077985720538,-6.577941280809611e+306,163.60936127805212,-670.6118499341301,-646.4321595123654,-5.850061077265607e+307,690.9312034404943];

[-7.673889809672225e+307,-101.81999362276485,5.0,0.327413087553871];

new Uint8Array();

new Uint8Array();

function f13(a14, a15, a16) {

    a14 <= a14;

    const v18 = [4096,13,1024,129,1199911847,10,-11,9];

    const v20 = new Proxy(v18, {});

    try { v20(); } catch (e) {}

    v20[2];

}

function f23() {

    ([4,-61572,9,1957989437,1073741824,128,-2])[6];

    for (let v26 = 0; v26 < 5; v26++) {

        v26 >>> v26;

    }

    for (let v28 = 0; v28 < 100; v28++) {

        f13("setSeconds");

    }

    const v31 = Symbol.dispose;

    const v33 = {

        [v31]() {

        },

    };

    using v34 = v33;

}

f23();

%OptimizeMaglevOnNextCall(f23);