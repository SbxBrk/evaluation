
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {

    const v10 = {

        c: a4,

        p(a7, a8) {

            this[a4] = a4;

            super[a7];

        },

        e: -12,

    };

    return v10;

}

const t11 = f3?.constructor;

new t11(1425773050);

const v13 = f3(-9223372036854775807, -9223372036854775807);

class C16 {

    static #g = v13;

    static set d(a18) {

        const v19 = `

            const t18 = 1425773050;

            t18.toString = a18;

        `;

        eval(v19);

    }

    static set c(a23) {

    }

}

new C16();

const v25 = new C16();

try { v25.constructor(); } catch (e) {}

function f27() {

    return { ..."boolean" };

}

f27();

f27();

new Uint32Array(3);

Uint8Array.BYTES_PER_ELEMENT = Uint8Array;

try { BigUint64Array.bind(1425773050); } catch (e) {}

function f40(a41) {

    f27();

    %OptimizeMaglevOnNextCall(f27);

}

const v45 = [4];

try { v45.every("function"); } catch (e) {}

const v48 = new Worker(f40, { type: "function" });

v48.getMessage();

new Int8Array(3221);

try { new Int32Array(f3, v13, v13); } catch (e) {}

WeakMap.b = WeakMap;

WeakMap.length = -2147483648n;

const v57 = /SnLa.Aa(?!bbb|bb)c*/dvgiy;

v57.lastIndex;

v57.valueOf = f27;

class C59 {

}

C59.name = C59;

try { C59.keyFor(); } catch (e) {}

gc({ execution: "async", type: "minor" });

function f66() {

    -163530867 * -163530867;

}

f66();