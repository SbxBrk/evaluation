
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(8);

let [...v4] = v2;

try { true.isWellFormed(); } catch (e) {}

new BigInt64Array(3791);

function f11(a12) {

    function f14(a15) {

        ("function").length;

        let {...v17} = "function";

    }

    this.onmessage = f14;

    const t10 = "function";

    t10[65536] %= a12;

}

const v20 = [v4];

new Worker(f11, { arguments: v20, type: "function" });

const v23 = [Float64Array,Uint8Array];

[];

v23.name;

function f27() {

}

try { f27(); } catch (e) {}