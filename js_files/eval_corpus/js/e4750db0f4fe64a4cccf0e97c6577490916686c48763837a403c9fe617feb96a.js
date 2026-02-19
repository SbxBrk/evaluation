
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = undefined;

function f1() {

    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];

    for (let v3 = 0; v3 < 5; v3++) {

        ~v3;

    }

    let v5 = -4294967295;

    [v0,v5] = v2;

    for (let v6 = 0; v6 < 5; v6++) {

    }

    const v8 = Symbol.dispose;

    const v10 = {

        [v8]() {

        },

    };

    using v11 = v10;

}

f1();

f1();

%OptimizeMaglevOnNextCall(f1);

f1();