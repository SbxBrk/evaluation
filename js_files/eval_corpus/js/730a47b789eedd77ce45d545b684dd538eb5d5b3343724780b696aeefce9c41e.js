
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    #valueOf(a5) {

        a5();

    }

}

function f7(a8, a9) {

}

f7();

const v11 = f7();

function f12() {

}

class C13 extends f12 {

    [-1];

    [v11] = f7;

}

C13.execution;

new C13();

C13.__lookupSetter__();

C13[227];

[-9007199254740991,16,723481485,34814,10,2147483649,-128,65537];

function F24(a26, a27, a28, a29) {

    if (!new.target) { throw 'must be called with new'; }

    a29 ?? a29;

}

function f31() {

    function f32(a33, a34, a35) {

        for (let v36 = 0; v36 < 5; v36++) {

            const v38 = this.console;

            const t27 = constructor().performance.measure;

            t27("bigint");

            v38.profile();

        }

    }

    new Worker(f32, { type: "function" });

}

f31();

f31();