
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F9(a11, a12, a13, a14) {

    if (!new.target) { throw 'must be called with new'; }

    this.f = a12;

    this.b = "TnQ";

    this.f = a11;

    this.a = a12;

}

new F9(64, "65536", "4uzOI", "4uzOI");

new F9(536870887, "-9007199254740992", "257", "e");

new F9(536870887, "257", "-9007199254740992", "257");

class C21 {

    static n(a23, a24) {

        Object.defineProperty("aN", 1158, { configurable: true, value: a23 });

        const v25 = a23.length;

        this[-2] = "aN";

        super.b ^= v25;

        return v25;

    }

    #f;

    #e;

    static g = "-635375739";

}

const v26 = new C21();

let v27;

try { v27 = v26.propertyIsEnumerable("aN"); } catch (e) {}

const v28 = new C21();

function f29(a30, a31, a32) {

    a31[0] = a31;

    this.onmessage = v28;

    function f34(a35) {

        +a35;

        const t30 = "O";

        t30.length = 6;

    }

    this.onmessage = f34;

    const v38 = [this,this,a30,a31];

    [a31,v38,a31,v38];

    ["-635375739","aN"];

}

f29.toJSON = "-9007199254740992";

const v43 = ["function",f29,v28];

const v44 = { arguments: v43, type: "function" };

v44.flushDenormals = "-635375739";

new Worker(f29, v44);

const v46 = v28?.constructor;

try { new v46(); } catch (e) {}

const v48 = new C21();

v48[Symbol.toStringTag] = v48;

const v54 = [-Infinity,-107.39089435523158,-3.0];

const v55 = [52039,554392456];

function F56(a58, a59) {

    if (!new.target) { throw 'must be called with new'; }

    a59.g = "-9007199254740992";

    a58.length;

    a59.g = a59;

}

const v61 = new F56(v54, F56);

function f62() {

    for (const v64 of v54) {

    }

    return RangeError = 4527n;

}

v61.toString = f62;

Int8Array[0] = v26;

const v66 = new Int8Array(v55);

f29(v48, Int8Array, Worker);

v27["O"] = v27;

C21.g;

try { v48.toString(f62, 4527n, v26, eval, eval); } catch (e) {}

try { new BigInt64Array(Int8Array, 4294967297n, v54); } catch (e) {}

const v74 = new BigInt64Array();

try { v74.entries(); } catch (e) {}

try { v74.fill(v61); } catch (e) {}

const v78 = Uint8Array?.constructor;

try { new v78("O"); } catch (e) {}

function f80() {

    return v66;

}

try { f80(); } catch (e) {}

function f82(a83, a84, a85) {

    return a83;

}

const v87 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0C,

    0x02, 0x60, 0x03, 0x6F, 0x6F, 0x6F, 0x01, 0x6F, 0x60, 0x00,

    0x01, 0x6F, 0x02, 0x2F, 0x02, 0x07, 0x69, 0x6D, 0x70, 0x6F,

    0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

    0x5F, 0x30, 0x5F, 0x76, 0x38, 0x32, 0x00, 0x00, 0x07, 0x69,

    0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70,

    0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x38, 0x30, 0x00,

    0x01, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

    0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03,

    0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00,

    0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x01, 0x01, 0x00,

    0x0A, 0x01, 0x00,

])),

{ imports: {

    import_0_v82: f82,

    import_1_v80: f80,

} });