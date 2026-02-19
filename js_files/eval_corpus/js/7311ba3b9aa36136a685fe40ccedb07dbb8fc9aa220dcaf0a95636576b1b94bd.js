
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

}

let v4 = [9,-62475,1073741823,1073741824,775800615,753308130,1849575321];

v4[4];

const v6 = [8,127,4,-2147483649,0];

try { v6.splice(v6, v4); } catch (e) {}

const v8 = [2141219701,1205085670,0,-4294967295];

class C9 {

    n(a11, a12) {

        v4++;

        const t9 = "uY";

        t9[Symbol.dispose] = "uY";

        return a11;

    }

    static h = "0";

    [-1] = "-9007199254740992";

    a;

    static [v8];

}

new C9();

const v17 = new C9();

v17.a = v17;

new C9();

function f19(a20, a21) {

    const v22 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));

    for (const v23 in v22) {

    }

    return f19;

}

try { f19("-9007199254740992", f0); } catch (e) {}

new Worker(f19, { type: "function" });

class C29 {

}

try { new C29(); } catch (e) {}

const v33 = new Worker(C29, { type: "function" });

try { v33.terminateAndWait(); } catch (e) {}