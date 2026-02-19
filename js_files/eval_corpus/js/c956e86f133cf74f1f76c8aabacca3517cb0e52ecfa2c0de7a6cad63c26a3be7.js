
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    m(a5, a6) {

        new Proxy(this, {});

        return 1000000000.0;

    }

    [16] = 16;

    static #c = 65118;

    10 = 16;

    static 0 = 16;

}

new C3();

new C3();

const v12 = new C3();

class C13 {

    static #g = 65118;

    [1000000000.0] = 1000000000.0;

    b;

    static b;

    536870889 = 1000000000.0;

    #m(a15, a16) {
FuzzerInjectionPoint(21);
        try { this.setInt8(v12, 65118); } catch (e) {}

        gc();

        try {

            C3.valueOf(true, a15, true);

        } catch(e22) {

        }

        return a16;

    }

}

new C13();

new C13();

const v25 = new C13();

const v26 = [];

const v27 = [v26,v26];

const v28 = [v27];

const v29 = [v27,v28,v27,v27,v28];

function F30(a32) {

    if (!new.target) { throw 'must be called with new'; }

    const v33 = this?.constructor;

    try { new v33(this); } catch (e) {}

    this.d = v28;

    this.g = v27;

    this.c = v26;

}

F30.arguments;

const v36 = new F30(v29);

const v37 = new F30(F30);

const v38 = v37?.valueOf;

try { new v38(); } catch (e) {}

new F30(v36);

class C41 extends F30 {

    a = v36;

    #o(a43, a44) {

        if (v36) {

            super[v37] = a43;

            const v47 = +4294967297;

            ++C13;

            Math.sqrt(C13);

            Math.tanh(C13);

            C13 >>> v47;

            C13 % v47;

            v47 + 4294967297;

            class C57 {

                o(a59, a60) {

                    const v61 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                        0x01, 0x00,

                    ])));

                    a60.c |= -1295678622;

                    return -0.0;

                }

            }

            const v62 = new C57();

            const v63 = new C57();
FuzzerInjectionPoint(77);
            const v66 = v62.d;

            try { v63(); } catch (e) {}

            [v62,4096];

            function f69() {

                class C72 {

                    g;

                    c = -4.221877022850638;

                }

            }

            const v74 = new Uint8ClampedArray();

            for (const v76 of v74) {
FuzzerInjectionPoint(88);
                if (v66) {

                }

                BigInt64Array % BigInt64Array;

            }

            try {

                v29.#o(F30);

            } catch(e79) {

            }

        } else {

            gc({ execution: "async", type: "major" });

        }

        return a43;

    }

}

const v85 = new C41();

new C41();

const v87 = new C41();

v87.g = v87;

const v88 = [268435441,-10706,128,-1515391077,38580,-1402878461,-37323714];

let v89;

try { v89 = v88.map(v85); } catch (e) {}

const v90 = [326218466,8,32430];

const v92 = [5,-11,9007199254740990] !== v37;

let v93;

try { v93 = C41.toSpliced(v92, 16, 1000000000.0); } catch (e) {}

[v25,v90,v93,v37];

[v27];

[v90,C41,v92,v89,v26];

class C97 {

}

C97.prototype = C97;

const v98 = new C97();

class C100 {

    static #f;

    static #d = 4.466069204691195;

}

try { new C100(); } catch (e) {}

new C100();

for (let v103 = 0; v103 < 32; v103++) {

    v98["p" + v103] = v103;

}