
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /\xf0\x9f\x92\xa9/mdviy;

class C1 {

    valueOf(a3, a4) {

        super[a4] = a4;

    }

    static [v0];

}

const v5 = new C1();

const v6 = new C1();

v6.valueOf();

class C9 extends C1 {

    static 5;

    static #h = v5;

}

-9223372036854775807 | -9223372036854775807;

function f13(a14, a15) {

}

class C17 {

}

const v18 = new C17();

try { v18(); } catch (e) {}

try { v18.constructor(); } catch (e) {}

function f21() {

    const v22 = {};

}

Uint8Array.BYTES_PER_ELEMENT = Uint8Array;

BigUint64Array.bind();

function f29(a30) {

    function f31(a32, a33, a34) {

        function F35(a37) {

            if (!new.target) { throw 'must be called with new'; }

            const v38 = this.constructor;

            try { new v38(); } catch (e) {}

        }

        new F35();

    }

    f31();

    f31();

    for (const v44 of "execution") {

        gc("async");

    }

}

new Worker(f29, { type: "function" });

try { Int32Array(f13, f13, f13); } catch (e) {}

/SnLa.Aa(?!bbb|bb)c*/dvgiy.lastIndex;

gc({ execution: "async", type: "minor" });