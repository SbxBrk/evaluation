
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [268435441,65536,-9223372036854775807,2000888005,7,2147483647,-1,-1073741824];

function f2() {

    const v3 = /\11/msgiy;

    with (v3) {

        for (let v4 = 0; v4 < 5; v4++) {

            try { Int8Array.of(); } catch (e) {}

            const v9 = ([v1]).reduceRight(Set);

            try { v9.reduceRight(v9); } catch (e) {}

            function F11() {

                if (!new.target) { throw 'must be called with new'; }

                Int8Array instanceof Int16Array;

            }

            F11();

        }

    }

    return v3;

}

new Worker(f2, { type: "function" });