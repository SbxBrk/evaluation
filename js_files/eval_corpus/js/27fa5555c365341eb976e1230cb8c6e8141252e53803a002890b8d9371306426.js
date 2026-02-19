
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = undefined;

function f3(a4, a5, a6) {

    a4 <= a4;

    const v8 = [4096,13,1024,129,1199911847,10,-11,9];

    const v10 = new Proxy(v8, {});

    v10[2];

}

function f12() {

    const v13 = [4,-61572,9,1957989437,1073741824,128,-2];

    for (let v14 = 0; v14 < 5; v14++) {

        v14 >>> v14;

        v14 >> v14;

    }

    let v17 = -4294967295;

    [v1,v17] = v13;

    for (let v18 = 0; v18 < 100; v18++) {

        f3("setSeconds");

    }

    const v21 = Symbol.dispose;

    const v23 = {

        [v21]() {

        },

    };

    using v24 = v23;

    function f25(a26) {

    }

    f25.length = f25;

}

f12();

f12();

%OptimizeMaglevOnNextCall(f12);

f12();