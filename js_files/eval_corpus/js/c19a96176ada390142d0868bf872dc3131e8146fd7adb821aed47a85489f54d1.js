
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    let v3 = undefined;

    function f4() {

        const v5 = [4,-61572,9,1957989437,1073741824,128,-2];

        let v6 = -4294967295;

        [v3,v6] = v5;

        const v8 = Symbol.dispose;

        const v10 = {

            [v8]() {

            },

        };

        using v11 = v10;

        return f4;

    }

    return f4();

}

const v13 = f0();

class C14 {

    constructor(a16, a17) {

        this.e();

        %OptimizeFunctionOnNextCall(f0);

    }

    e = f0;

}

new C14(v13, C14);

new C14(v13, f0);