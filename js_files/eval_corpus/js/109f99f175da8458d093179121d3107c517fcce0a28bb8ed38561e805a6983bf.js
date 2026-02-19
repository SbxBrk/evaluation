
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static #o(a5, a6) {

        function F7(a9, a10) {

            if (!new.target) { throw 'must be called with new'; }

        }

        F7(4294967295, "c");

        return a6;

    }

}

const v14 = { maxByteLength: 233 };

new Float32Array(58);

class C20 {

}

class C21 extends C20 {

    set f(a23) {

    }

    static {

    }

}

function f26(a27, a28) {

    function f30(a31) {

        const v35 = [1.1602520168717228e+308,NaN,0.19221390425722107,9.297933006027621e+307,-2.2250738585072014e-308,-Infinity,1.0,-1000000000.0,1000000.0,1.7976931348623157e+308];

        const v37 = { __proto__: Uint8Array, h: v35 };

    }

    this.onmessage = f30;

}

const v40 = [C3];

new Worker(f26, { arguments: v40, type: "function" });

function F44() {

    if (!new.target) { throw 'must be called with new'; }

}

class C47 {

}

const v48 = new C47();

class C49 extends C47 {

    ["a"] = "a";

    static 16;

    [v48];

}

/\11a/mdsgi.compile();