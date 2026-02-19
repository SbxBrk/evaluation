
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

}

class C1 {

    constructor() {

        const v5 = (this >= this ? this : this).constructor;

        try { new v5(); } catch (e) {}

    }

    #valueOf() {

        function f8() {

            const v9 = /\P{gc=Decimal_Number}abc|def|ghixabc?/mvsy;

            function f10() {

            }

            v9.toString = f10;

        }

        return f0;

    }

}

new C1();

new C1();

/jabc/u;

new C1();

const v15 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));

class C16 {

}

Symbol.for();

const v35 = {

    toString(a20, a21, a22, a23) {

        function f24(a25, a26, a27, a28) {

            try { a27.toString(); } catch (e) {}

            const v30 = { ...this };

            try { v30.readbuffer(v15); } catch (e) {}

            v30.testRunner.quit();

        }

        f24.arguments = f24;

        f24(a22, a23, this);

    },

};

v35.toString();

class C37 {

}