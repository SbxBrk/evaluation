
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

    Date.parse(-2.220446049250313e-16);

    Uint16Array.g = Uint16Array;

    this.a = -7;

}

const v7 = new F0();

function f8(a9) {

    try { a9["valueOf"](F0, F0, a9, v7); } catch (e) {}

    return a9;

}

F0.valueOf = f8;

const v12 = new F0();

let v14 = 4294967297;

const v17 = /gpy7QS?/udgiy;

function F18(a20, a21) {

    if (!new.target) { throw 'must be called with new'; }

}

function f22(a23, a24) {

    const v26 = Symbol.dispose;

    const v33 = {

        value: v12,

        next() {

        },

        [v26]() {

            const t0 = 354833251;

            t0.c |= 354833251;

            class C32 {

                static [2147483649n] = 0n;

            }

            return a23;

        },

    };

    using v34 = v33;

    return v34;

}

Object.defineProperty(F18, "valueOf", { writable: true, configurable: true, enumerable: true, value: f22 });

const v35 = [-4096,4294967296];

v35[1] = v35;

let v39 = [5.0,1.086302118340775e+308,-4.0,1000000000.0,NaN,-8.028061503276937e+307];

function f40(a41) {

    v17.c = v39;

    return f22;

}

v39.valueOf = f40;

[-1000.0,-2.220446049250313e-16,0.6887866808183691,-1000000000000.0,-1000000000000.0];

for (let i = 0; i < 100; i++) {

    const t47 = 3;

    t47.valueOf = v14;

    Math.cos(-4.0);

    --v14;

    !v14;

    ~F0;

    F18 | 3;

    class C58 {

    }

    ++v39;

}