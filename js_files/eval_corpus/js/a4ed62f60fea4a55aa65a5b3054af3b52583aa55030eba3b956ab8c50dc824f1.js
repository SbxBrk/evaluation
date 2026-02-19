
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];

const v1 = [];

function f2() {

}

function F5(a7, a8) {

    if (!new.target) { throw 'must be called with new'; }

    function f9(a10, a11, a12, a13) {

        const v15 = --a13;

        v1 + 9;

        return +v15;

    }

    f9(f2, -1024n, 127n, v0);

    const v19 = this.constructor;

    try { new v19(); } catch (e) {}

    a7 | a7;

}

const v22 = new F5();

const t17 = v22.constructor;

new t17(f2);

const v25 = new F5();

const t20 = v25.constructor;

new t20(127n);