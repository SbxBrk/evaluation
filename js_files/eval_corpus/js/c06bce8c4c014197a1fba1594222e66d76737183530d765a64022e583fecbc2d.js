
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static n(a5, a6) {

        Object.defineProperty("aN", 1158, { configurable: true, value: a5 });

        const v7 = a5.length;

        this[-2] = "aN";

        super.b ^= v7;

        return v7;

    }

    #f;

    #e;

    static g = "-635375739";

}

const v8 = new C3();

let v9;

try { v9 = v8.propertyIsEnumerable("aN"); } catch (e) {}

const v10 = new C3();

function f11(a12, a13, a14) {

    function f16(a17) {

        +a17;

        const t18 = "O";

        t18.length = 6;

    }

    this.onmessage = f16;

    const v20 = [this,this,a12,a13];

    [a13,v20,a13,v20];

    ["-635375739","aN"];

}

const v25 = ["function",f11,v10];

new Worker(f11, { arguments: v25, type: "function" });

const v28 = v10?.constructor;

try { new v28(); } catch (e) {}

const v30 = new C3();

const v34 = [-Infinity,-107.39089435523158,-3.0];

const v35 = [52039,554392456];

function F36(a38, a39) {

    if (!new.target) { throw 'must be called with new'; }

    a38.length;

    a39.g = a39;

}

const v41 = new F36(v34, F36);

function f42() {

    for (const v44 of v34) {

    }

    return RangeError = 4527n;

}

v41.toString = f42;

const v46 = new Int8Array(v35);

f11(v30, Int8Array, Worker);

v9["O"] = v9;

C3.g;

try { v30.toString(f42, 4527n, v8, eval, eval); } catch (e) {}

try { new BigInt64Array(Int8Array, 4294967297n, v34); } catch (e) {}

const v54 = new BigInt64Array();

try { v54.entries(); } catch (e) {}

try { v54.fill(v41); } catch (e) {}

const v58 = Uint8Array?.constructor;

try { new v58("O"); } catch (e) {}

function f60() {

    return v46;

}

try { f60(); } catch (e) {}

function f62(a63, a64, a65) {

    return a63;

}

const v67 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0C,

    0x02, 0x60, 0x03, 0x6F, 0x6F, 0x6F, 0x01, 0x6F, 0x60, 0x00,

    0x01, 0x6F, 0x02, 0x2F, 0x02, 0x07, 0x69, 0x6D, 0x70, 0x6F,

    0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

    0x5F, 0x30, 0x5F, 0x76, 0x36, 0x32, 0x00, 0x00, 0x07, 0x69,

    0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70,

    0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x36, 0x30, 0x00,

    0x01, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

    0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03,

    0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00,

    0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x01, 0x01, 0x00,

    0x0A, 0x01, 0x00,

])),

{ imports: {

    import_0_v62: f62,

    import_1_v60: f60,

} });