
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
~-4294967296;

gc({ execution: "async", type: "minor" });

try { ("construct").valueOf(); } catch (e) {}

%VerifyType("valueOf");

try { ("-5316").lastIndexOf(-12n); } catch (e) {}

const t5 = "object";

t5[0] = "object";

4 * 4;

let v31 = 7;

v31++;

undefined ?? undefined;

const v43 = {

    [BigInt64Array](a38, a39) {

        super.a *= 4;

    },

};

v43.e = v43;

function f44() {

    const v54 = {

        [0.3523583302332207](a48, a49) {

            delete undefined[f44];

        },

    };

    return v31;

}

try { f44(); } catch (e) {}

Worker.length;

const v59 = { type: "function" };

const v63 = new ArrayBuffer(2252, { maxByteLength: 3064346285 });

const v65 = new Uint8Array(v63);

try { v65.reverse(); } catch (e) {}

const v69 = new Uint8Array(16);

!v69.includes(16);