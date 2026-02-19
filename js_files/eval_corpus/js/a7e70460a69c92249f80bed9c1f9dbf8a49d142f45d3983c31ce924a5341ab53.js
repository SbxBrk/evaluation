
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
-994226116n ^ -994226116n;

-4;

new Uint8Array(4);

new BigInt64Array(8);

new Int32Array(123);

try { ("g").includes(-26428n); } catch (e) {}

undefined ?? undefined;

const v26 = {};

512 >> 512;

function f29() {

    const v31 = [992.6031831380169,1000000.0,2.2250738585072014e-308,1.7976931348623157e+308,66.6818015136746,-1000000000.0,1000000000000.0,6.775584404055792,1000000000000.0];

    v31[2] = v31;

    try { new Symbol(); } catch (e) {}

    const v34 = Symbol.dispose;

    const v36 = {

        [v34]() {

        },

    };

    v36.c = v36;

    using v37 = v36;

    v37.b = v37;

    v26[41803] = v26;

    undefined >>> undefined;

    const v41 = { a: -4294967295, a: -163530867 };

    const v42 = v41?.toString;

    try { new v42(); } catch (e) {}

    v41.a;

    const v45 = [536870912,4];

    try { Math.cbrt(4); } catch (e) {}

    Math.log2(v45 >> 45324);

    const v51 = v41.a;

    v51 + v51;

}

f29();

const v54 = f29();

v54 ?? v54;

%OptimizeMaglevOnNextCall(f29);

f29();