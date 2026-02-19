
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [7909,731260488];

class C1 {

    toString(a3, a4) {

        a3[93];

        const v8 = v0 ?? a4;

        Math.abs(-0.0);

        -v8;

        Math.sqrt(-0.0);

        return a3;

    }

    #m(a13, a14, a15, a16) {

        try {

        } catch(e17) {

        }

    }

}

const v18 = C1.toString();

function f19(a20, a21) {

}

const v24 = [C1,v18];

new Worker(f19, { arguments: v24, type: "function" });